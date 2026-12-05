"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { countryCode, countryName, countryOptions, type BrokerRecommendationsData } from "@/lib/broker-recommendations/shared";
import styles from "./broker-recommendations.module.css";

const preferenceKey = "devin-forex-broker-country";
const preferenceEvent = "devin-forex-country-change";
let memoryPreference: string | null = null;
function savedCountry() {
  try { return countryCode(memoryPreference ?? sessionStorage.getItem(preferenceKey)) ?? ""; } catch { return countryCode(memoryPreference) ?? ""; }
}
function subscribe(callback: () => void) { window.addEventListener(preferenceEvent, callback); return () => window.removeEventListener(preferenceEvent, callback); }
function chooseCountry(value: string) {
  memoryPreference = countryCode(value) ?? "";
  try { if (memoryPreference) sessionStorage.setItem(preferenceKey, memoryPreference); else sessionStorage.removeItem(preferenceKey); } catch { /* Manual choice still works when storage is unavailable. */ }
  window.dispatchEvent(new Event(preferenceEvent));
}
const hydrationSubscribe = () => () => {};
const cache = new Map<string, { data: BrokerRecommendationsData; expires: number }>();
const inflight = new Map<string, Promise<BrokerRecommendationsData>>();
function load(country: string, excludeBroker?: string) {
  const params = new URLSearchParams();
  if (country) params.set("country", country);
  if (excludeBroker) params.set("exclude", excludeBroker);
  const key = params.toString();
  const existing = cache.get(key);
  if (existing && existing.expires > Date.now()) return Promise.resolve(existing.data);
  const running = inflight.get(key);
  if (running) return running;
  const promise = fetch(`/api/broker-recommendations${key ? `?${key}` : ""}`, { cache: "no-store", signal: AbortSignal.timeout(5000) }).then(async response => {
    if (!response.ok) throw new Error("Country suggestions unavailable");
    const data = await response.json() as BrokerRecommendationsData;
    if (!Array.isArray(data.brokers) || !["regional", "research", "neutral", "guidance"].includes(data.mode)) throw new Error("Invalid suggestions");
    cache.set(key, { data, expires: Date.now() + 5 * 60000 });
    return data;
  }).finally(() => inflight.delete(key));
  inflight.set(key, promise);
  return promise;
}

type Props = { initial: BrokerRecommendationsData; excludeBroker?: string; placement?: "intro" | "middle" };
export function BrokerStrip({ initial, excludeBroker, placement = "intro" }: Props) {
  const selected = useSyncExternalStore(subscribe, savedCountry, () => "");
  return <CountryBrokerPanel key={selected} initial={initial} selected={selected} excludeBroker={excludeBroker} placement={placement} />;
}

function CountryBrokerPanel({ initial, selected, excludeBroker, placement }: Props & { selected: string }) {
  const id = useId();
  const hydrated = useSyncExternalStore(hydrationSubscribe, () => true, () => false);
  const [data, setData] = useState<BrokerRecommendationsData>(initial);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    void load(selected, excludeBroker).then(result => { if (active) setData(result); }).catch(() => {
      if (active) {
        setFailed(true);
        setData({ ...initial, country: selected || null, countryName: countryName(selected), source: selected ? "selected" : "unavailable", mode: "neutral", brokers: initial.brokers.map(broker => ({ ...broker, offer: null })) });
      }
    });
    return () => { active = false; };
  }, [selected, excludeBroker, initial]);
  const brokers = data.brokers.filter(broker => broker.slug !== excludeBroker);
  const affiliate = brokers.some(broker => broker.offer?.isAffiliate);
  return <aside className={styles.panel} data-broker-discovery data-placement={placement} data-nosnippet data-country={data.country ?? "unknown"} data-mode={data.mode} aria-labelledby={`${id}-title`}>
    <header className={styles.heading}>
      <h2 id={`${id}-title`}>{data.mode === "guidance" ? `Broker rules in ${data.countryName}` : data.countryName ? `Reviewed brokers for ${data.countryName}` : "Explore reviewed brokers"}</h2>
      <span className={styles.disclosure}>{affiliate ? "Affiliate links" : brokers.some(broker => broker.offer) ? "Official links" : "Broker research"}</span>
      <label className={styles.country}><MapPin size={16} aria-hidden="true" /><span className={styles.srOnly}>Your country of residence</span><select aria-label="Your country of residence" disabled={!hydrated} value={selected || "auto"} onChange={event => chooseCountry(event.target.value === "auto" ? "" : event.target.value)}><option value="auto">{data.source === "automatic" && data.countryName ? `Automatic: ${data.countryName}` : "Detect country automatically"}</option>{hydrated && countryOptions.map(([code, name]) => <option value={code} key={code}>{name}</option>)}</select></label>
    </header>
    {data.mode === "guidance" ? <div className={styles.guidance}><p>Check the local trading and funding restrictions before considering an offshore account.</p>{data.guide && <Link href={data.guide}>Read the country guide <ArrowUpRight size={16} aria-hidden="true" /></Link>}</div> : !brokers.length ? <div className={styles.guidance}><p>No current account links are confirmed for this selection.</p><Link href="/reviews">Browse reviewed brokers <ArrowUpRight size={16} aria-hidden="true" /></Link></div> : <div className={styles.cards}>{brokers.map(broker => <div className={styles.card} key={broker.slug}>
      <Image className={styles.logo} src={broker.logo} width={40} height={40} alt="" unoptimized />
      <div className={styles.broker}><Link href={broker.reviewUrl} title={`Read our ${broker.name} review`}>{broker.name}</Link><span title={broker.focus}>{broker.focus}</span></div>
      {broker.offer && <a className={styles.cta} href={broker.offer.url} target="_blank" rel={`${broker.offer.isAffiliate ? "sponsored " : ""}nofollow noopener noreferrer`} aria-label={`Open ${broker.name}${broker.offer.kind === "website" ? " website" : " account application"} (new tab)`} data-country-broker-cta>Open<ArrowUpRight size={17} aria-hidden="true" /></a>}
    </div>)}</div>}
    <footer className={styles.footer}>
      <p className={styles.risk} aria-live="polite">{failed ? "Account links are temporarily unavailable. " : ""}Availability depends on residence and account entity. Leveraged trading can cause substantial losses.</p>
      <details><summary>Location & selection</summary><p>{data.source === "automatic" ? "Approximate browsing country; change it if your residence differs. " : selected ? "Using your selected country of residence. " : "Automatic country detection is unavailable; choose your residence. "}Only reviewed brokers appear. A country article is not required. This is a research shortlist, not confirmation of acceptance, local permission or personal suitability.</p>{affiliate && <p>We may earn a commission if you sign up through an affiliate link.</p>}{brokers.some(broker => broker.offer) && <ul>{brokers.filter(broker => broker.offer).map(broker => <li key={broker.slug}><a href={broker.offer!.sourceUrl} target="_blank" rel="noopener noreferrer">{broker.name} official source</a> · checked {broker.offer!.checkedAt}</li>)}</ul>}<p>Country detection uses Vercel’s approximate country header. No GPS or third-party location service is used. Your manual choice is shared between these panels and remembered in this tab. <Link href="/about#country-suggestions">Location and selection policy</Link>.</p>{data.guide && <p><Link href={data.guide}>Read the country research</Link></p>}</details>
    </footer>
  </aside>;
}

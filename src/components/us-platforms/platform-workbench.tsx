"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { softwareNames, type ComparisonProvider, type Software } from "@/lib/us-platforms/shared";
import styles from "./us-platforms.module.css";

const filters = [{id:"all",label:"All platforms"},{id:"mt4",label:"MetaTrader 4"},{id:"mt5",label:"MetaTrader 5"},{id:"tradingview",label:"TradingView"},{id:"beginner",label:"Beginner-friendly"},{id:"native",label:"Proprietary platforms"}] as const;
type Filter=typeof filters[number]["id"];
export function PlatformWorkbench({ providers }: { providers:ComparisonProvider[] }) {
  const [filter,setFilter]=useState<Filter>("all");
  const [experience,setExperience]=useState("any");
  const [software,setSoftware]=useState("any");
  const rows=providers.filter(provider=>filter === "all" || (filter === "beginner" ? provider.beginnerInterface : provider.platforms.includes(filter)));
  const matches=providers.filter(provider=>(experience !== "beginner" || provider.beginnerInterface) && (software === "any" || (software === "desktop" ? provider.platforms.some(p=>p === "prorealtime" || p === "thinkorswim") : provider.platforms.includes(software as Software))));
  return <>
    <div className={styles.filters} role="group" aria-label="Filter US platform comparison">{filters.map(item=><button key={item.id} type="button" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}</div>
    <p className={styles.resultCount} role="status">{rows.length} providers · {filters.find(item=>item.id===filter)!.label}</p>
    <div className={`cg-decision-table ${styles.matrix}`} role="region" aria-label="US forex trading platform comparison" tabIndex={0}>
      <table><caption>Published US software and account considerations</caption><thead><tr><th scope="col">Provider</th><th scope="col">Software</th><th scope="col">Pricing basis</th><th scope="col">Key limitation</th><th scope="col">US site</th></tr></thead><tbody>{rows.map(provider=><tr key={provider.id}>
        <th scope="row"><a href={`#${provider.id}`}>{provider.name}</a><span className={styles.tableCategory}>{provider.category}</span></th>
        <td data-label="Software"><ul className={styles.softwareList}>{provider.platforms.map(platform=><li key={platform}>{softwareNames[platform]}</li>)}</ul></td>
        <td data-label="Pricing basis">{provider.pricing}</td><td data-label="Key limitation">{provider.limitation}</td>
        <td data-label="US site"><a className={styles.tableOpen} href={provider.href} target="_blank" rel={provider.rel} aria-label={`Open ${provider.name} US website (new tab)`} data-us-provider-cta={provider.id}>Open<ArrowUpRight size={16} aria-hidden="true" /></a></td>
      </tr>)}</tbody></table>
    </div>
    <p className={styles.small}>Beginner-friendly is an editorial interface category, not a financial-suitability assessment. Check the specific US account and software connection.</p>
    <section className={styles.finder} aria-label="Find compatible platforms"><div><h3 id="platform-finder-title">Find compatible platforms</h3><p>Match software preferences, then investigate the account.</p></div>
      <div className={styles.finderControls}>
        <div><label htmlFor="platform-experience">Experience preference</label><select id="platform-experience" value={experience} onChange={e=>setExperience(e.target.value)}><option value="any">Any experience</option><option value="beginner">Beginner interface shortlist</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></div>
        <div><label htmlFor="platform-software">Preferred trading software</label><select id="platform-software" value={software} onChange={e=>setSoftware(e.target.value)}><option value="any">Any software</option><option value="native">Broker web/mobile</option><option value="mt4">MetaTrader 4</option><option value="mt5">MetaTrader 5</option><option value="tradingview">TradingView</option><option value="desktop">ProRealTime / thinkorswim desktop</option></select></div>
      </div>
      <div className={styles.finderMatches} aria-live="polite"><strong>Matching providers</strong>{matches.length ? <ul>{matches.map(provider=><li key={provider.id}><a href={`#${provider.id}`}>{provider.name}</a></li>)}</ul> : <p>No provider in this shortlist matches both selections. Try another software or experience preference.</p>}</div>
      <p className={styles.small}>Software compatibility only. No assessment of your finances, trading risk or account approval.</p>
    </section>
  </>;
}

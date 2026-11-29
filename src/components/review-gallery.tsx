"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, TrendingUp, X } from "lucide-react";
import type { ReviewDirectoryEntry } from "@/lib/reviews/research-types";
import logos from "@/data/reviews/broker-logos.json";
import styles from "./review-gallery.module.css";

type GalleryEntry = ReviewDirectoryEntry & { reviewYear?: string };

export function ReviewGallery({ entries }: { entries: GalleryEntry[] }) {
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("default");
  const search = query.trim().toLowerCase();
  const matching = entries.filter(entry => `${entry.name} ${entry.country ?? ""}`.toLowerCase().includes(search));
  const visible = order === "default" ? matching : [...matching].sort((a, b) => order === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

  return <div className={styles.directory}>
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={20} aria-hidden="true" />
        <span className={styles.srOnly}>Search broker reviews</span>
        <input type="search" placeholder="Search broker or country" value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Clear broker search" onClick={() => setQuery("")}><X size={18} aria-hidden="true" /></button>}
      </label>
      <label className={styles.sort}>Sort by<select aria-label="Sort broker reviews" value={order} onChange={event => setOrder(event.target.value)}><option value="default">Directory order</option><option value="az">Broker name: A–Z</option><option value="za">Broker name: Z–A</option></select></label>
    </div>
    <p className={styles.count} role="status">{matching.length} {matching.length === 1 ? "broker review" : "broker reviews"}{search ? ` matching “${query.trim()}”` : " to explore"}</p>
    <div className={styles.grid} data-review-gallery>
      {visible.map((entry, index) => {
        const logo = logos.find(item => item.slug === entry.slug);
        return <article key={entry.slug} className={styles.card}>
          <Link href={entry.href ?? `/reviews/${entry.slug}`} className={styles.link} prefetch={false}>
            <div className={styles.cover} aria-hidden="true" data-review-cover>
              <span className={styles.logo} data-review-cover-logo>{logo ? <Image src={logo.src} width={logo.width} height={logo.height} alt="" className={styles.logoImage} loading={index < 3 ? "eager" : "lazy"} unoptimized /> : <span className={styles.initials}>{entry.name.split(/\s+/)[0].slice(0, 5)}</span>}</span>
              <div className={styles.coverCopy}><span className={styles.year}>{entry.reviewYear ? `${entry.reviewYear} Review` : "Broker Review"}</span><strong className={styles.brokerName} data-review-cover-name>{entry.name}</strong></div>
              <span className={styles.brand} data-review-cover-brand><span className={styles.brandMark}><TrendingUp size={18} /></span>DEVIN FOREX</span>
            </div>
            <h2 className={styles.title}>{entry.name} Review<ArrowUpRight size={21} aria-hidden="true" /></h2>
          </Link>
        </article>;
      })}
    </div>
    {!visible.length && <div className={styles.empty}><h2>No matching broker reviews</h2><p>Try a broker name such as Exness, XM or IG, or clear your search to see all reviews.</p><button type="button" onClick={() => setQuery("")}>Show all broker reviews</button></div>}
    <p className={styles.note}>Logos belong to their respective owners. The directory order is not a broker ranking.</p>
  </div>;
}

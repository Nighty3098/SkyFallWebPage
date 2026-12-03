import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import RevealText from "@/components/RevealText";
import styles from "./Modules.module.css";

const modules = [
  {
    title: "Telegram Analyzer",
    desc: "Multi-account profiling, channel collection, interaction graphs, media extraction.",
  },
  {
    title: "Telegram Downloader",
    desc: "Media, documents and messages from channels and groups with speed throttling and proxy rotation.",
  },
  {
    title: "Username Search",
    desc: "Presence across 3,300+ sites using the Sherlock and Maigret dual engine.",
  },
  {
    title: "Social",
    desc: "Bluesky, Mastodon and Instagram profiles — bio, followers, posts and handle matches.",
  },
  {
    title: "Reddit OSINT",
    desc: "Archived posts, comments and removed content, subreddits, identifiers and timezone estimates.",
  },
  {
    title: "Dorking",
    desc: "7,944 Google dorks across 14 categories via DuckDuckGo or a local SearXNG.",
  },
  {
    title: "Git Research",
    desc: "User profiling, secret scanning (240+ patterns), email extraction and code dorking.",
  },
  {
    title: "Domain Analyzer",
    desc: "16-step recon: DNS, WHOIS, SSL, headers, WAF, subdomains, CT, threat intel and JS secrets.",
  },
  {
    title: "Email OSINT",
    desc: "Breach search, HIBP, .eml and header analysis (SPF/DKIM/DMARC), registered accounts.",
  },
  {
    title: "Leaks",
    desc: "Infostealer and breach search by email, username or domain — Hudson Rock, LeakCheck, HIBP, Dehashed.",
  },
  {
    title: "Phone OSINT",
    desc: "Validation, carrier lookup, social association and leak checks.",
  },
  {
    title: "MAC Address",
    desc: "BSSID geolocation via Yandex, Apple, Google, Microsoft and Mylnikov, plotted on a map.",
  },
  {
    title: "Wi-Fi Map",
    badge: "New",
    desc: "Public access-point map with local WiGLE CSV, JSON and SQLite imports, SSID search and password-aware results.",
  },
  {
    title: "Public Cameras",
    badge: "New",
    desc: "camlist.net inventory on a live map — filter by city or country, inspect streams and coordinates.",
  },
  {
    title: "Shodan",
    badge: "New",
    desc: "Host lookup, full-text search, facets, DNS, honeyscore, exploits, on-demand scans and alerting.",
  },
  {
    title: "Geo",
    desc: "Sun/shadow geometry, inverse shadow geolocation, NASA FIRMS fires and GDACS disasters.",
  },
  {
    title: "Archive",
    desc: "Wayback closest snapshot, CDX listing and on-demand save, plus archive.today checks.",
  },
  {
    title: "Crypto Analysis",
    desc: "Address tracing and transaction search across 10 networks.",
  },
  {
    title: "File Analysis",
    desc: "Metadata extraction, embedded objects, hash lookups, VirusTotal verdicts and GPS maps.",
  },
  {
    title: "Metadata Cleaner",
    badge: "New",
    desc: "Strip EXIF, GPS and document metadata from images, PDF, Office, archives, audio and ebooks.",
  },
  {
    title: "Steganography",
    desc: "Hidden data detection via LSB, spectral analysis, EOI markers, tail data and ELA heatmaps.",
  },
  {
    title: "Search4Faces",
    desc: "Reverse face search over VK photos — match, age, city and similarity score.",
  },
  {
    title: "IP Logger",
    badge: "New",
    desc: "Serve a tracked page and capture IP, geolocation, ISP, browser and proxy headers on a live hit map.",
  },
  {
    title: "Graph Analytics",
    desc: "Investigation graphs with 28 entity types, 30 relation types, enrichment transforms and custom plugins.",
  },
  {
    title: "AI Report",
    desc: "Seven-section report from every panel via local Ollama, with [FACT]/[INFERRED]/[HYPOTHESIS] markers.",
  },
  {
    title: "MCP Server",
    desc: "181 tools over stdio/SSE that plug SkyFall into AI agents — recon, Telegram, graph edits and cases.",
  },
  {
    title: "Cases",
    desc: "One workspace per investigation with an organised evidence tree and Markdown autosave.",
  },
  {
    title: "Downloader",
    desc: "Fetch files, YouTube videos and GitHub repos by link, with progress and optional proxy.",
  },
];

export default function Modules() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(`.${styles.card}`).forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} id="modules" ref={rootRef}>
      <header className={styles.header}>
        <RevealText
          as="h2"
          className="section-title"
          lines={["28 modules.", "One case file."]}
          scrollTrigger
        />
        <p className={styles.subtitle}>
          Every module covers a stage of the intelligence lifecycle — from
          collection to reporting — and feeds structured evidence into a single
          case graph.
        </p>
      </header>

      <div className={styles.grid}>
        {modules.map((m, i) => (
          <article className={styles.card} key={m.title}>
            <div className={styles.top}>
              <span className={styles.index}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {m.badge && <span className={styles.badge}>{m.badge}</span>}
            </div>
            <h3 className={styles.title}>{m.title}</h3>
            <p className={styles.desc}>{m.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import RevealText from "@/components/RevealText";
import styles from "./Mcp.module.css";

const stats = [
  { value: 181, label: "MCP tools", animate: true },
  { value: 26, label: "modules exposed", animate: true },
  { value: 2, label: "transports", animate: false },
];

const groups = [
  {
    title: "Recon",
    count: 56,
    desc: "Domains, hosts, Shodan, Wi-Fi and public cameras.",
    tools: ["domain_*", "shodan_*", "wifi_map_*", "camera_inventory"],
  },
  {
    title: "Identity",
    count: 35,
    desc: "Usernames, social profiles, Reddit, email, leaks, phones and MAC.",
    tools: ["username_*", "reddit_*", "leak_*", "mac_*"],
  },
  {
    title: "Telegram",
    count: 14,
    desc: "OSINT lookups, analyzer, downloader, avatars and background jobs.",
    tools: [
      "telegram_analyzer_*",
      "telegram_downloader_*",
      "telegram_jobs",
      "telegram_*_by_*",
    ],
  },
  {
    title: "Workspace",
    count: 25,
    desc: "Graph editing, transforms, cases and settings.",
    tools: ["graph_*", "graph_run_transform", "case_*", "settings_*"],
  },
  {
    title: "Analysis",
    count: 34,
    desc: "Geo, archives, files, metadata, stego, dorks, GitHub and crypto.",
    tools: ["geo_*", "archive_*", "metadata_*", "steganography_*"],
  },
  {
    title: "Operations",
    count: 17,
    desc: "IP Logger, proxy pool, downloads, faces and the local LLM report.",
    tools: ["ip_logger_*", "proxy_*", "download", "generate_report"],
  },
];

export default function Mcp() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count ?? 0);
        const state = { value: 0 };
        el.textContent = "0";
        gsap.to(state, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(state.value));
          },
        });
      });

      gsap.fromTo(
        `.${styles.group}`,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: `.${styles.groups}`,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} id="mcp" ref={rootRef}>
      <header className={styles.header}>
        <RevealText
          as="h2"
          className="section-title"
          lines={["181 tools.", "Any agent."]}
          scrollTrigger
        />
        <div className={styles.headerRow}>
          <p className={styles.subtitle}>
            The built-in FastMCP server exposes every SkyFall module over stdio
            or SSE. Point Claude Desktop, Cursor or your own agent at it and
            drive the same recon, graph and case workflows programmatically.
          </p>
          <a
            className={styles.docLink}
            href="https://github.com/Nighty3098/SkyFall/blob/main/DOC.md#mcp-servers"
            target="_blank"
            rel="noreferrer"
          >
            MCP reference <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className={styles.stats}>
        {stats.map((s) => (
          <div className={styles.stat} key={s.label}>
            <span
              className={styles.statValue}
              data-count={s.animate ? s.value : undefined}
            >
              {s.value}
            </span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.groups}>
        {groups.map((g) => (
          <article className={styles.group} key={g.title}>
            <div className={styles.groupHead}>
              <h3 className={styles.groupTitle}>{g.title}</h3>
              <span className={styles.groupCount}>{g.count} tools</span>
            </div>
            <p className={styles.groupDesc}>{g.desc}</p>
            <div className={styles.chips}>
              {g.tools.map((t) => (
                <span className={styles.chip} key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

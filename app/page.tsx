import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { ClaimEvidencePreview } from "@/components/epf/ClaimEvidencePreview";
import { BoardPhoto, BoardThread, CaseIndex, DeskLamp } from "@/components/home/EvidenceBoard";
import claimReady from "@/public/images/board/claim-ready.webp";
import legacyGarage from "@/public/images/board/legacy-garage.webp";
import steamStorefront from "@/public/images/board/steam-storefront.webp";
import trackerStatus from "@/public/images/board/tracker-status.webp";
import xrayAnalysis from "@/public/images/board/xray.webp";
import nightRun from "@/public/images/board/night-run.webp";
import styles from "./portfolio.module.css";

const PROJECTS = [
  {
    id: "epf-claims",
    href: "/case-studies/epf-claims",
    name: "EPF Claims",
    photo: claimReady,
    photoAlt: "A member portal showing a Form 19 final settlement and the Submit claim action",
    caption: "EPF member portal prototype",
    subject: "Provident fund withdrawals",
    title: "Catch claim errors before a member files",
    dek: "A member can wait weeks to hear their claim failed, then get a rejection message that leaves the fix unclear.",
    decision: "Claim Ready compares the records before filing, flags the exact mismatch, and tells the member who can fix it.",
    metrics: [
      { k: "Claims filed", v: "7.96 cr" },
      { k: "Rejected", v: "1.74 cr" },
      { k: "Rejection rate", v: "~22%" },
    ],
    cta: "Read the EPF claims breakdown",
  },
  {
    id: "real-racing-legacy",
    href: "/case-studies/real-racing-legacy",
    name: "Real Racing 3",
    photo: legacyGarage,
    photoAlt: "The proposed Real Racing 3 Legacy Garage",
    caption: "Legacy Garage concept",
    subject: "Live-service shutdown",
    title: "Five hundred million downloads. What survives the finish line?",
    dek: "An independent product study of Real Racing 3's shutdown and a proposed Legacy Garage for preserving thirteen years of player history.",
    metrics: [
      { k: "Downloads", v: "500M+" },
      { k: "Service life", v: "13 years" },
      { k: "Shutdown", v: "20 Mar 2026" },
    ],
    cta: "Read the shutdown study",
  },
  {
    id: "steam-discovery",
    href: "/case-studies/steam-discovery",
    name: "Steam Discovery",
    photo: steamStorefront,
    photoAlt: "A recreated Steam storefront comparing Elden Ring, Hollow Knight, and Cyberpunk 2077",
    caption: "Storefront teardown",
    subject: "Marketplace discovery",
    title: "Steam discovery is becoming an attention market",
    dek: "A product case study on crowded release volume, concentrated wishlist gains, and the discovery disadvantage facing games without pre-existing traction.",
    metrics: [
      { k: "2025 releases", v: "21,308" },
      { k: "Next Fest scale", v: "4,244 games" },
      { k: "Concentration", v: "Top 4%" },
    ],
    cta: "Read the Steam discovery study",
  },
  {
    id: "job-tracker",
    href: "/case-studies/job-tracker",
    name: "Job Tracker",
    photo: trackerStatus,
    photoAlt: "The PRD’s status model from saved to applied, assessment, and interviewing",
    caption: "Application status model",
    subject: "Product requirements",
    title: "Job trackers don’t fail on day one. They fail when the applications pile up.",
    dek: "A discovery-stage PRD for a web app and browser extension: one-click capture, user-confirmed status updates, and a single view of every pending follow-up.",
    metrics: [
      { k: "Stage", v: "Discovery" },
      { k: "Requirements", v: "16 · P0–P2" },
      { k: "Go / no-go gates", v: "3" },
    ],
    cta: "Read the PRD",
  },
  {
    id: "xray-analysis",
    href: "https://vishwaraj25.github.io/xray-fracture-detection/",
    sourceHref: "https://github.com/vishwaraj25/xray-fracture-detection/tree/grouped-svm-pipeline",
    name: "X-Ray Analyser",
    photo: xrayAnalysis,
    photoAlt: "X-ray images with Grad-CAM overlays from the experimental fracture detection model",
    caption: "Model attention on sample X-rays",
    subject: "Computer vision research",
    title: "What does a fracture detector actually learn?",
    dek: "An experimental X-ray classifier that compares a classical SVM with a fine-tuned ResNet-18, evaluates both against a metadata baseline, and uses Grad-CAM to inspect model attention.",
    metrics: [
      { k: "Baseline", v: "HOG + LBP / SVM" },
      { k: "Image model", v: "ResNet-18" },
      { k: "Web demo", v: "ONNX" },
    ],
    cta: "Open the X-Ray Analyser demo",
  },
  {
    id: "night-run",
    href: "https://vishwaraj25.itch.io/night-run",
    sourceHref: "https://github.com/vishwaraj25/Night-run",
    name: "Night Run",
    photo: nightRun,
    photoAlt: "Street combat in Night Run, a side-scrolling game set in a cyberpunk city",
    caption: "Night Run gameplay",
    subject: "Game development",
    title: "A side-scrolling shooter set in a cyberpunk city",
    dek: "A 2D Godot game with four weapons, a timed shield that reflects shots, and a mech boss. The project includes keyboard and touch controls.",
    metrics: [
      { k: "Engine", v: "Godot" },
      { k: "Genre", v: "2D action" },
      { k: "Controls", v: "Keyboard and touch" },
    ],
    cta: "Play Night Run on itch.io",
  },
];

const PRINCIPLES = [
  {
    title: "Deconstruct the incentive",
    body: "A pricing page, a delivery guarantee, an in-app economy: user behaviour is never irrational, it responds to the incentive structure. Find the incentive and you find the friction.",
  },
  {
    title: "Respect the constraints",
    body: "Good strategy isn’t an infinite wishlist. Product thinking shows under tight budgets, small teams and technical bottlenecks, where discipline in scope creates depth of craft.",
  },
  {
    title: "Measure the tails, not the mean",
    body: "A 12-minute average delivery is worthless if the 90th percentile triggers 30% cancellation. Always evaluate the tail of the user experience.",
  },
];

export default function HomePage() {
  return (
    <div id="board" className={styles.board}>
      <DeskLamp boardId="board" />
      <BoardThread boardId="board" />
      <div className={styles.layout}>
        <section className={styles.opening} aria-labelledby="portfolio-title">
          <div className={styles.titleSheet}>
            <span className={styles.pin} data-thread-pin aria-hidden="true" />
            <h1 id="portfolio-title" className={styles.title}>Vishwaraj <span>Saxena</span></h1>
            <p className={styles.role}>Product intern at Leap</p>
            <p className={styles.summary}>I investigate how products work, where people get stuck, and what could change.</p>
            <a href="#epf-claim-check" className={styles.darkAction}>
              Try the EPF claim check <ArrowDown aria-hidden="true" size={17} />
            </a>
          </div>

          <nav className={styles.photoIndex} aria-label="Find a case on the board">
            {PROJECTS.map((study) => (
              <a key={study.href} href={`#${study.id}`} className={styles.indexPhoto}>
                <span className={styles.pin} data-thread-pin aria-hidden="true" />
                <Image src={study.photo} alt="" unoptimized loading="eager" />
                <span className={styles.indexCaption}>{study.name} <ArrowDown aria-hidden="true" size={15} /></span>
              </a>
            ))}
          </nav>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <h2 id="work-title" className={styles.boardHeading}>The case files</h2>
          <CaseIndex studies={PROJECTS.map(({ id, name }) => ({ id, name }))} />
          {PROJECTS.map((study, index) => (
              <article id={study.id} key={study.id} data-board-case className={styles.case} aria-labelledby={`${study.id}-title`}>
                <span className={styles.caseStain} aria-hidden="true" />
                <div className={styles.caseSheet}>
                  <span className={styles.pin} data-thread-pin aria-hidden="true" />
                  <div className={styles.casePaper}>
                    <p className={styles.caseLabel}>
                      Case {String(index + 1).padStart(2, "0")} <span>{study.subject}</span>
                    </p>
                    <h3 id={`${study.id}-title`}>{study.name}</h3>
                    <p className={styles.finding}>{study.title}</p>
                    {"decision" in study ? (
                      <dl className={styles.caseBrief}>
                        <div><dt>What I found</dt><dd>{study.dek}</dd></div>
                        <div><dt>What I’d change</dt><dd>{study.decision}</dd></div>
                      </dl>
                    ) : <p className={styles.caseBody}>{study.dek}</p>}
                    <dl className={styles.metrics}>
                      {study.metrics.map((metric) => (
                        <div key={metric.k}>
                          <dt>{metric.k}</dt>
                          <dd>{metric.v}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link href={study.href} className={styles.textAction}>
                      {study.cta} <ArrowRight aria-hidden="true" size={17} />
                    </Link>
                    {study.sourceHref && (
                      <p className={styles.caseBody}><a href={study.sourceHref}>View {study.name} source on GitHub</a></p>
                    )}
                  </div>
                </div>
                {study.id === "epf-claims" ? (
                  <ClaimEvidencePreview />
                ) : (
                  <BoardPhoto
                    image={study.photo}
                    alt={study.photoAlt}
                    caption={study.caption}
                    href={study.href}
                    linkLabel={study.sourceHref ? study.cta : "Read the full case study"}
                  />
                )}
              </article>
          ))}
        </section>

        <section id="philosophy" className={styles.notes} aria-labelledby="notes-title">
          <h2 id="notes-title" className={styles.boardHeading}>How I evaluate systems</h2>
          <div className={styles.noteGrid}>
            {PRINCIPLES.map((principle) => (
              <article key={principle.title} className={styles.note}>
                <span className={styles.pin} data-thread-pin aria-hidden="true" />
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className={styles.about}>
          <span className={styles.pin} data-thread-pin aria-hidden="true" />
          <h2 id="about-title">About</h2>
          <p className={styles.finding}>Product thinking across consumer systems</p>
          <p>I combine product analysis across funnel analytics, queuing, unit economics, and retention with interaction design. I study what people can do, how a product responds, where people get stuck, and what the team can change.</p>
          <nav aria-label="Contact" className={styles.contacts}>
            <a href="mailto:contact@vishwaraj.dev">Email <Mail aria-hidden="true" size={16} /></a>
            <a href="https://www.linkedin.com/in/vishwarajsaxena/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={16} /></a>
            <a href="https://github.com/vishwaraj25" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
          </nav>
        </section>

        <footer className={styles.boardFooter}>
          <span>© 2026 Vishwaraj Saxena</span>
          <a href="#board">Back to top</a>
        </footer>
      </div>
    </div>
  );
}

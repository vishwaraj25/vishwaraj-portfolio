import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CASE_REPORTS, type CaseReportId } from "@/lib/case-reports";
import styles from "./CaseReport.module.css";

export function CaseReport({
  caseId,
  contentClassName,
  children,
}: {
  caseId: CaseReportId;
  contentClassName: string;
  children: ReactNode;
}) {
  const report = CASE_REPORTS[caseId];
  const boardHref = `/#${caseId}`;

  return (
    <article aria-labelledby="case-report-title" className={styles.report}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link className={styles.returnLink} href={boardHref}>
            <ArrowLeft size={17} aria-hidden="true" /> Back to the board
          </Link>
          <h1 id="case-report-title">{report.title}</h1>
          <p className={styles.description}>{report.description}</p>

          <dl className={styles.summary}>
            {report.summary.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>

          <nav className={styles.contents} aria-label="In this case study">
            <p>In this case study</p>
            <ul>
              {report.sections.map(([id, title]) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className={`${styles.content} ${contentClassName}`}>{children}</div>

      <footer className={styles.footer}>
        <nav className={styles.inner} aria-label="Continue exploring">
          <Link className={styles.returnLink} href={boardHref}>
            <ArrowLeft size={17} aria-hidden="true" /> Back to the board
          </Link>
          <Link className={styles.nextLink} href={`/case-studies/${report.next}`}>
            <span>Next case <strong>{CASE_REPORTS[report.next].title}</strong></span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </nav>
      </footer>
    </article>
  );
}

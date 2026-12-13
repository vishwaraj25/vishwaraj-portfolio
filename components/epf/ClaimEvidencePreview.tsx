"use client";

import { useState } from "react";
import { Check, CircleAlert } from "lucide-react";
import { EPF_NAME_EXAMPLE } from "@/lib/epf-example";
import styles from "@/app/portfolio.module.css";

export function ClaimEvidencePreview() {
  const [mismatch, setMismatch] = useState(false);

  return (
    <section id="epf-claim-check" tabIndex={-1} className={styles.claimExhibit} aria-labelledby="claim-exhibit-title">
      <span className={styles.pin} data-thread-pin aria-hidden="true" />
      <h4 id="claim-exhibit-title">Try the name check</h4>
      <p>Add an initial to one record and see what happens before filing.</p>

      <dl className={styles.claimRecords}>
        <div>
          <dt>EPF record</dt>
          <dd>{EPF_NAME_EXAMPLE.epf}</dd>
        </div>
        <div data-mismatch={mismatch || undefined}>
          <dt>Aadhaar record</dt>
          <dd>{mismatch ? EPF_NAME_EXAMPLE.aadhaar : EPF_NAME_EXAMPLE.epf}</dd>
        </div>
      </dl>

      <label className={styles.claimToggle}>
        <input type="checkbox" checked={mismatch} onChange={(event) => setMismatch(event.currentTarget.checked)} />
        Add a middle initial to Aadhaar
      </label>

      <div className={styles.claimResult} data-mismatch={mismatch || undefined} role="status" aria-atomic="true">
        {mismatch ? <CircleAlert aria-hidden="true" size={21} /> : <Check aria-hidden="true" size={21} />}
        <div>
          <strong>{mismatch ? "Name mismatch blocks filing" : "Name check passes"}</strong>
          <p>{mismatch ? "Claim Ready points to the EPF name field so the member can request a correction before filing." : "The two records show the same name."}</p>
        </div>
      </div>

      <p className={styles.claimNote}>Prototype with example records. This demo checks one field.</p>
    </section>
  );
}

import { CaseReport } from "@/components/case-studies/CaseReport";
import type { Metadata } from "next";
import s from "./job-tracker.module.css";

export const metadata: Metadata = {
  title: "Job Application Tracker PRD | Vishwaraj Saxena",
  description:
    "A discovery-stage product requirements document for a low-effort job application tracker for students and early-career job seekers.",
};

/* Maps plain class names to the hashed CSS-module names. */
const c = (...names: string[]) => names.map((n) => s[n]).join(" ");

/* Every figure on this page is a scope count from the PRD itself
   (requirements, assumptions, gates) or a proposed default (7-day
   follow-up, 14-day staleness, phase durations). Nothing here is a
   measured result: the product is at the discovery stage. */
export default function JobTrackerPage() {
  return (
    <CaseReport caseId="job-tracker" contentClassName={`theme-global ${s.page}`}>
      <div className={s.scopeSummary}><div className={s.wrap}>
        <dl className={c("stats")}>
          <div><dt>Stage</dt><dd>Discovery</dd></div>
          <div><dt>Requirements</dt><dd>16 · P0–P2</dd></div>
          <div><dt>Riskiest assumptions</dt><dd>5</dd></div>
          <div><dt>Go / no-go gates</dt><dd>3</dd></div>
          <div><dt>Version</dt><dd>v0.2 · Nov 2026</dd></div>
        </dl>
      </div></div>

      <section id="problem"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>01</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>The problem</p>
          <h2>Every update costs effort, so the tracker decays exactly when it’s needed most.</h2>
          <p className={c("narrow")}>Job seekers applying across job boards, career pages, campus portals and email can’t keep an accurate record of applications, recruiter responses and next steps. The failure follows a predictable loop:</p>
          <div className={c("loop")}>
            <div>Starts a spreadsheet or Notion tracker with good intent</div>
            <div>Volume rises; each entry is copied by hand</div>
            <div>Status changes arrive in email, LinkedIn and portals — unlogged</div>
            <div>The tracker goes stale and is abandoned</div>
            <div>Follow-ups are missed; no one knows which applications are alive</div>
          </div>
          <div className={c("grid","g2")}>
            <div className={c("card")}><span className={c("tag")}>Why it matters</span>Missed follow-ups and forgotten interview steps cost real opportunities in the season when early-career candidates have the least margin for error.</div>
            <div className={c("card")}><span className={c("tag")}>Why now</span>Entry-level hiring runs across many fragmented channels, and browser extensions make low-friction capture from any job page practical.</div>
          </div>
        </div>
      </div></section>

      <section id="users"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>02</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Target users</p>
          <h2>Built first for the final-year student applying in bursts.</h2>
          <div className={c("grid","g3")}>
            <div className={c("card","accent")}><span className={c("tag")}>Primary · P0</span><h3>Final-year student</h3><p className={c("small","muted")}>Applies in bursts during placement season across campus portals, job boards and career pages.</p><p className={c("small")} style={{ margin: 0 }}><b>Pain:</b> loses track of what was applied where; misses follow-ups.</p></div>
            <div className={c("card")}><span className={c("tag")}>P1</span><h3>Recent graduate</h3><p className={c("small","muted")}>Searching full-time, often for months, with higher volume and longer cycles.</p><p className={c("small")} style={{ margin: 0 }}><b>Pain:</b> stale tracker; can’t see which applications are still alive.</p></div>
            <div className={c("card")}><span className={c("tag")}>P2</span><h3>Early-career switcher</h3><p className={c("small","muted")}>1–3 years in, applying selectively while employed, with limited time.</p><p className={c("small")} style={{ margin: 0 }}><b>Pain:</b> wants reminders and interview context in one place.</p></div>
          </div>
          <blockquote><span>Job to be done</span>When I apply to jobs across different platforms, I want my applications tracked with minimal manual effort, so I can focus on applying, preparing for interviews and following up.</blockquote>
        </div>
      </div></section>

      <section id="evidence"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>03</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Evidence &amp; assumptions</p>
          <h2>The problem is real. How widespread it is, we don’t know yet.</h2>
          <p className={c("narrow")}>Public user discussions describe spreadsheets becoming hard to maintain, conversations scattered across platforms, and trouble knowing what needs a follow-up. These are qualitative signals — so the plan is built around testing five assumptions before building.</p>
          <div className={c("scroll")}><table className={c("tbl")}>
            <thead><tr><th>#</th><th>Assumption</th><th>Risk if wrong</th><th>How we test it</th></tr></thead>
            <tbody>
              <tr><td>A1</td><td>Students apply to enough roles that tracking becomes painful</td><td>No problem worth solving</td><td>Survey + 12–15 interviews</td></tr>
              <tr><td>A2</td><td>Manual entry effort is the main reason trackers are abandoned</td><td>Capture features miss the real cause</td><td>Interviews; diary study of current trackers</td></tr>
              <tr className={c("hot")}><td>A3</td><td><b>Users will install a browser extension to capture applications</b></td><td>Core capture flow fails</td><td>Fake-door test; prototype install rate</td></tr>
              <tr className={c("hot")}><td>A4</td><td><b>Users trust and accept suggested status updates</b></td><td>Statuses stay stale</td><td>Usability test with a clickable prototype</td></tr>
              <tr><td>A5</td><td>A follow-up view drives weekly return</td><td>Low retention after setup</td><td>Concierge pilot over 3–4 weeks</td></tr>
            </tbody>
          </table></div>
          <p className={c("note")}>Highlighted: the two riskiest assumptions — the MVP depends on both, and neither has evidence yet.</p>
        </div>
      </div></section>

      <section id="goals"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>04</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Hypothesis, goals &amp; non-goals</p>
          <h2>Reduce the effort, and the tracker stays true.</h2>
          <p className={c("narrow")}>If we reduce the effort to capture applications, keep statuses accurate and surface next actions, users will keep their tracker up to date — and act on more follow-ups.</p>
          <div className={c("grid","g2")}>
            <div className={c("card")}><span className={c("tag")}>Goals</span><ul>
              <li>Capturing an application takes seconds, not minutes</li>
              <li>Statuses stay accurate through user-confirmed updates</li>
              <li>Every pending action lives in one clear view</li>
              <li>Learn enough to decide whether to invest beyond MVP</li></ul></div>
            <div className={c("card")}><span className={c("tag")}>Non-goals for MVP</span><ul>
              <li>Auto-applying to jobs at scale</li>
              <li>Job discovery or recommendations</li>
              <li>Resume building or AI cover letters</li>
              <li>Changing any status without user confirmation</li>
              <li>Native mobile apps; recruiter-facing features</li></ul></div>
          </div>
        </div>
      </div></section>

      <section id="scope"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>05</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>MVP scope</p>
          <h2>Three workflows: capture, status, follow-up.</h2>
          <p className={c("narrow")}>P0 items are required for the first usability test; P2 inbox suggestions are gated on assumption A4.</p>
          <div className={c("grid","g3")}>
            <div className={c("card")}><span className={c("tag")}>Workflow 1</span><h3>Capture</h3><ul className={c("req")}>
              <li><span>One-click save from the job page, pre-filling company, role, location, URL</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Review and edit fields before saving</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Manual “Add application” fallback</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Duplicate detection</span><span className={c("pill","p1")}>P1</span></li>
              <li><span>Import from CSV / Google Sheets</span><span className={c("pill","p1")}>P1</span></li>
              <li><span>Attach resume version and notes</span><span className={c("pill")}>P2</span></li></ul></div>
            <div className={c("card")}><span className={c("tag")}>Workflow 2</span><h3>Status</h3><ul className={c("req")}>
              <li><span>One status per application from a fixed set</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>One-click status change from list or detail</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Activity timeline per application</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Prompt to confirm stale statuses (14 days)</span><span className={c("pill","p1")}>P1</span></li>
              <li><span>Opt-in inbox that suggests changes; user confirms each</span><span className={c("pill")}>P2</span></li></ul></div>
            <div className={c("card")}><span className={c("tag")}>Workflow 3</span><h3>Follow-up</h3><ul className={c("req")}>
              <li><span>“Needs attention” view: overdue follow-ups, interviews, stale apps</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Auto-suggested follow-up date (default 7 days)</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Mark done, snooze or dismiss</span><span className={c("pill","p0")}>P0</span></li>
              <li><span>Weekly email digest (opt-in)</span><span className={c("pill","p1")}>P1</span></li>
              <li><span>Contacts per application with last-contact date</span><span className={c("pill","p1")}>P1</span></li></ul></div>
          </div>
        </div>
      </div></section>

      <section id="status"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>06</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Status model</p>
          <h2>Every application moves forward or closes. Only the user confirms a change.</h2>
          <div className={c("flow")} role="img" aria-label="Saved, Applied, Assessment, Interviewing, Offer">
            <div className={c("st")}><b>Saved</b><small>not yet sent</small></div><div className={c("arrow")}><span>→</span></div>
            <div className={c("st")}><b>Applied</b><small>follow-up day 7</small></div><div className={c("arrow")}><span>→</span></div>
            <div className={c("st")}><b>Assessment</b><small>OA or screen</small></div><div className={c("arrow")}><span>→</span></div>
            <div className={c("st")}><b>Interviewing</b><small>one or more rounds</small></div><div className={c("arrow")}><span>→</span></div>
            <div className={c("st")}><b>Offer</b><small>decision due</small></div>
          </div>
          <div className={c("ends")}>
            <div className={c("closed")}><div className={c("lab")}>Closed · reachable from any open stage</div><div className={c("row")}>
              <div className={c("st")}><b>Rejected</b><small>by employer</small></div>
              <div className={c("st")}><b>Withdrawn</b><small>by you</small></div>
              <div className={c("st")}><b>No response</b><small>stale, you confirm</small></div></div></div>
            <div className={c("won")}><div className={c("lab")}>From Offer</div><b>Accepted</b><small style={{ color: "#D9D2BC" }}>search complete</small></div>
          </div>
          <p className={c("note")}>Applications with no update for 14 days surface in “Needs attention” for the user to confirm — nothing changes silently.</p>
        </div>
      </div></section>

      <section id="metrics"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>07</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Success metrics</p>
          <h2>Measure accuracy, not just activity.</h2>
          <div className={c("star")}><div><div className={c("k")}>North star</div><div className={c("v")}>Tracker accuracy</div></div>
            <p>% of open applications whose status was confirmed or updated in the last 14 days. Targets will be set after baseline research and usability testing.</p></div>
          <div className={c("scroll")}><table className={c("tbl","plain")}>
            <thead><tr><th>Metric</th><th>Type</th><th>Definition</th></tr></thead>
            <tbody>
              <tr><td>First application tracked</td><td className={c("muted")}>Activation</td><td>% of new sign-ups who save one application within 24 hours</td></tr>
              <tr><td>Habit formed</td><td className={c("muted")}>Activation</td><td>% of new users who track 5+ applications in their first 7 days</td></tr>
              <tr><td>Weekly active trackers</td><td className={c("muted")}>Engagement</td><td>Users who add, update or act on an application in a week</td></tr>
              <tr><td>Time to capture</td><td className={c("muted")}>Efficiency</td><td>Median seconds from “Save” to a saved application</td></tr>
              <tr><td>Time to update</td><td className={c("muted")}>Efficiency</td><td>Median seconds to change a status or log a follow-up</td></tr>
              <tr><td>Follow-up completion</td><td className={c("muted")}>Outcome</td><td>% of surfaced follow-ups done or snoozed within 3 days</td></tr>
              <tr><td>Week-4 retention</td><td className={c("muted")}>Retention</td><td>% of activated users still weekly active in week 4</td></tr>
            </tbody>
          </table></div>
          <p className={c("note")}><b>Guardrails:</b> capture error rate, suggested-status rejection rate, and zero unauthorised data access.</p>
        </div>
      </div></section>

      <section id="trust"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>08</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Non-functional requirements</p>
          <h2>Trust is the product.</h2>
          <p className={c("narrow")}>Users are handing over their job search. The extension reads a page only when they click “Save”, and nothing runs in the background.</p>
          <div className={c("grid","g3")}>
            <div className={c("card")}><span className={c("tag")}>Privacy</span>No background browsing collection. Inbox access, if built, is opt-in, read-only, scoped to job messages, and revocable in one click.</div>
            <div className={c("card")}><span className={c("tag")}>Data control</span>Export everything as CSV; delete account and data at any time. Encryption in transit and at rest; no data selling.</div>
            <div className={c("card")}><span className={c("tag")}>Compliance</span>Consent flows compliant with applicable law, e.g. India’s DPDP Act, and GDPR for EU users.</div>
            <div className={c("card")}><span className={c("tag")}>Performance</span>Capture completes in under 2 seconds on supported job sites.</div>
            <div className={c("card")}><span className={c("tag")}>Reliability</span>Captured data is never lost; failed captures save as drafts.</div>
            <div className={c("card")}><span className={c("tag")}>Platform</span>Chrome extension first; responsive web app; WCAG 2.1 AA.</div>
          </div>
        </div>
      </div></section>

      <section id="landscape"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>09</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Competitive landscape</p>
          <h2>The wedge is accuracy over time, not more features.</h2>
          <div className={c("scroll")}><table className={c("tbl","plain")}>
            <thead><tr><th>Alternative</th><th>Why users choose it</th><th>Where it falls short</th></tr></thead>
            <tbody>
              <tr><td>Spreadsheets / Notion</td><td>Free, flexible, familiar</td><td>Fully manual; goes stale as volume grows</td></tr>
              <tr><td>Dedicated tracker apps</td><td>Purpose-built boards and capture</td><td>To be assessed in a teardown: effort to keep statuses current, fit for student volume, pricing</td></tr>
              <tr><td>Job-board “My applications”</td><td>Automatic, zero effort</td><td>Covers only that one platform</td></tr>
              <tr><td>Inbox and memory</td><td>No setup</td><td>Scattered; no view of pending actions</td></tr>
            </tbody>
          </table></div>
          <div className={c("grid","g3")}>
            <div className={c("card")}><span className={c("tag")}>Bet 1</span>A follow-up-first home — “what needs me today” — instead of a board of cards.</div>
            <div className={c("card")}><span className={c("tag")}>Bet 2</span>Stale-status prompts keep the tracker accurate without full automation.</div>
            <div className={c("card")}><span className={c("tag")}>Bet 3</span>Designed for placement season: bulk capture, campus portals, deadline-heavy cycles.</div>
          </div>
        </div>
      </div></section>

      <section id="validation"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>10</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Validation plan</p>
          <h2>Validate before building: four phases, three gates.</h2>
          <div className={c("road")}>
            <div className={c("phase")}><span className={c("wk")}>Weeks 1–3</span><h3>Discovery</h3><ul><li>User interviews</li><li>Student survey</li><li>Competitor teardown</li></ul><div className={c("gate")}><i></i></div></div>
            <div className={c("phase")}><span className={c("wk")}>Weeks 4–6</span><h3>Prototype test</h3><ul><li>Clickable prototype</li><li>Usability sessions</li><li>Extension fake door</li></ul><div className={c("gate")}><i></i></div></div>
            <div className={c("phase")}><span className={c("wk")}>Weeks 7–12</span><h3>MVP build</h3><ul><li>P0 requirements</li><li>Chrome extension</li><li>Metric instrumentation</li></ul><div className={c("gate")}><i></i></div></div>
            <div className={c("phase")}><span className={c("wk")}>Weeks 13–16</span><h3>Pilot</h3><ul><li>1–2 campuses</li><li>Track the metrics above</li><li>Scale, pivot or stop</li></ul></div>
          </div>
          <div className={c("gates")}>
            <div><b>Gate 1 · Problem confirmed</b>A1 and A2 hold</div>
            <div><b>Gate 2 · Capture trusted</b>A3 and A4 hold</div>
            <div><b>Gate 3 · Ready to pilot</b>All P0s pass QA</div>
          </div>
          <p className={c("note")}>Durations are proposals. A failed gate means revising scope, not pushing ahead.</p>
        </div>
      </div></section>

      <section id="risks"><div className={c("wrap","sec")}>
        <div><div className={c("num")}>11</div><div className={c("dot")}></div></div>
        <div>
          <p className={c("eyebrow")}>Risks &amp; open questions</p>
          <h2>What could break it, and what we’d do.</h2>
          <div className={c("scroll")}><table className={c("tbl","plain")}>
            <thead><tr><th>Risk</th><th>Impact</th><th>Mitigation</th></tr></thead>
            <tbody>
              <tr><td>Users won’t install an extension</td><td>High</td><td>Strong manual + CSV import fallback; test install rate early</td></tr>
              <tr><td>Job-site layouts break parsing</td><td>Medium</td><td>Always show an editable preview; start with the top 5–10 sites; generic fallback parser</td></tr>
              <tr><td>Inbox access feels invasive</td><td>High</td><td>Keep inbox out of MVP; if built, opt-in, read-only, narrow scope</td></tr>
              <tr><td>Usage is seasonal</td><td>Medium</td><td>Measure retention within active search periods; segment by cohort</td></tr>
              <tr><td>Low willingness to pay</td><td>Medium</td><td>Free core; explore partnerships with universities and career services</td></tr>
            </tbody>
          </table></div>
          <h3 style={{ marginTop: 36 }}>Open questions</h3>
          <ul className={c("checks")}>
            <li>Which 5–10 job sites and campus portals cover most of our users’ applications?</li>
            <li>Should the default home be a board, a list, or a “today” view?</li>
            <li>What follow-up timing do recruiters and career coaches recommend for entry-level roles?</li>
            <li>Is the initial market India, global, or both?</li>
            <li>What is the long-term model: freemium, university licensing, or partnerships?</li>
          </ul>
        </div>
      </div></section>
    </CaseReport>
  );
}

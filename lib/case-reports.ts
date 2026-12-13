export const CASE_REPORTS = {
  "epf-claims": {
    title: "EPF Claims",
    description: "Helping provident fund members catch claim errors before they file.",
    summary: [
      ["Problem", "Members can wait weeks for a rejection and still be unsure which record to correct."],
      ["Evidence", "About 1.74 crore of 7.96 crore claims filed in FY2024–25 were rejected, a rate of roughly 22%."],
      ["Proposal", "Claim Ready checks records before submission, names the mismatched field, and shows who can fix it."],
    ],
    sections: [
      ["claim-volume", "Claim volume"], ["cause-title", "Record errors"], ["journey-title", "Member journey"],
      ["solution-title", "Try Claim Ready"], ["experiment-title", "Experiment"], ["tradeoffs-title", "Trade-offs"],
    ],
    next: "real-racing-legacy",
  },
  "real-racing-legacy": {
    title: "Real Racing 3: The Last Lap",
    description: "What should a live-service game preserve for players when it shuts down?",
    summary: [
      ["Problem", "When Real Racing 3 went offline, players lost access to garages and progression they had built over years."],
      ["Evidence", "Public sources document more than 500 million downloads and a 13-year service life."],
      ["Proposal", "Legacy Garage gives players a chance to review and save a local archive before shutdown."],
    ],
    sections: [
      ["problem", "Player impact"], ["evidence", "Evidence"], ["shutdown-timeline", "Shutdown timeline"],
      ["preservation-scope", "Preservation scope"], ["legacy-garage", "Try Legacy Garage"], ["validation", "Evaluation"],
    ],
    next: "steam-discovery",
  },
  "steam-discovery": {
    title: "Steam Discovery",
    description: "Helping relevant games reach players before they have an established audience.",
    summary: [
      ["Problem", "Thousands of new releases compete for a limited number of places where players can discover them."],
      ["Evidence", "In the June 2026 Next Fest analysis, the top 4% of tracked games captured roughly 70% of estimated wishlist gains."],
      ["Proposal", "Rank relevant games using players’ current intent and feedback, then test whether more unfamiliar titles earn meaningful actions."],
    ],
    sections: [
      ["supply-title", "Release volume"], ["attention-title", "Next Fest evidence"], ["experience-title", "Try the storefront"],
      ["ranking-title", "Proposed ranking"], ["taste-discovery-title", "Try Taste Discovery"], ["experiment-title", "Experiment"], ["tradeoffs-title", "Trade-offs"],
    ],
    next: "job-tracker",
  },
  "job-tracker": {
    title: "Job Application Tracker",
    description: "A discovery-stage product requirements document for early-career job seekers.",
    summary: [
      ["Problem", "Manually updating applications across portals and inboxes takes time, and missed updates can lead to missed follow-ups."],
      ["Evidence", "Public user discussions suggest the problem exists. The PRD identifies five assumptions to test before building."],
      ["Proposal", "Capture applications in one click, ask users to confirm status changes, and surface pending follow-ups in one view."],
    ],
    sections: [
      ["problem", "Problem and users"], ["evidence", "Evidence"], ["scope", "MVP requirements"],
      ["status", "Status model"], ["validation", "Validation"], ["risks", "Risks"],
    ],
    next: "epf-claims",
  },
} as const;

export type CaseReportId = keyof typeof CASE_REPORTS;

export function hasCaseReport(pathname: string) {
  const match = /^\/case-studies\/([^/]+)\/?$/.exec(pathname);
  return match !== null && Object.hasOwn(CASE_REPORTS, match[1]);
}

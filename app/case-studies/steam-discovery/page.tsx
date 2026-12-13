import { CaseReport } from "@/components/case-studies/CaseReport";
import { ReleaseStory, ConcentrationStory, Storefront } from "@/components/steam/DiscoveryEvidence";
import { TasteDiscoveryDemo } from "@/components/steam/TasteDiscoveryDemo";
import s from "./steam.module.css";

export default function SteamDiscoveryPage() {
  return (
    <CaseReport caseId="steam-discovery" contentClassName={`theme-steam ${s.page}`}>
      <section className={s.supply} aria-labelledby="supply-title">
        <div className={s.reading}>
          <h2 id="supply-title">21,308 games launched on Steam in 2025.</h2>
          <p className={s.body}>Steam’s discovery challenge is not a lack of games. It is ranking an enormous catalogue into limited discovery space while keeping recommendations relevant.</p>
          <p className={s.body}>When existing traction is strongly associated with later discovery outcomes, relevant but unfamiliar games can enter the same discovery window from a much weaker starting position.</p>
        </div>
        <ReleaseStory />
      </section>

      <section className={s.attention} aria-labelledby="attention-title">
        <div className={s.attentionIntro}>
          <h2 id="attention-title">Wishlist gains at June 2026 Next Fest</h2>
          <p className={s.population}><strong>4,244</strong><span>tracked games</span></p>
        </div>
        <ConcentrationStory />
      </section>

      <section className={s.momentum} aria-labelledby="momentum-title">
        <h2 id="momentum-title">Games with an existing audience start ahead</h2>
        <p className={s.body}>Pre-festival audience size explained about 60% of outcome variance across 16,878 Next Fest games. Games entering with fewer than 500 followers gained a median of 11 followers.</p>
        <p className={s.source}>Sources: SakujoData, NextFestStats, Immutable. These associations describe the sample. Steam’s ranking logic was outside the study’s scope.</p>
      </section>

      <section className={s.experience} aria-labelledby="experience-title">
        <div className={s.reading}><h2 id="experience-title">How the storefront influences a choice</h2><p className={s.body}>Artwork, familiarity, reviews and social proof compete for your attention before you have played a thing.</p></div>
        <Storefront />
      </section>

      <section className={s.analysis} aria-labelledby="ranking-title">
        <h2 id="ranking-title">How Taste Discovery would rank games</h2>
        <p className={s.body}>Match what someone wants to play now, then give relevant games with less exposure a chance to appear. Familiarity and dislike are distinct signals in this model.</p>
        <ol className={s.rankingFlow}>
          <li><h3>Candidate games</h3><p>Start with eligible catalogue titles and remove games the player already knows.</p></li>
          <li><h3>Quality filter</h3><p>Check trust, compatibility, content preferences, and signs of a satisfying experience.</p></li>
          <li><h3>Relevance</h3><p>Match current intent with gameplay, mood, and the player&apos;s feedback.</p></li>
          <li><h3>Exposure balancing</h3><p>Give relevant, less-exposed games a chance without bypassing the quality threshold.</p></li>
          <li><h3>Ranked queue</h3><p>Offer a varied sequence and explain why each game belongs.</p></li>
        </ol>
        <p className={s.source}>Conceptual production pipeline. The demo only reranks a curated sample using preferences and feedback; it does not implement live quality or exposure models.</p>
      </section>
      <section className={s.solution} aria-labelledby="taste-discovery-title">
        <h2 id="taste-discovery-title">Try Taste Discovery</h2>
        <p className={s.body}>Set a preference and react to the results to see how the next recommendation changes.</p>
        <div className={s.demoFrame}><TasteDiscoveryDemo /></div>
      </section>

      <section className={s.analysis} aria-labelledby="experiment-title">
        <h2 id="experiment-title">How to test qualified discovery</h2>
        <div className={s.analyticColumns}><div><h3>Control</h3><p>Current discovery surfaces.</p></div><div><h3>Treatment</h3><p>Taste Discovery for eligible players, with assignment held stable at player level.</p></div></div>
        <div className={s.metricDefinition}><h3>Primary: Qualified Discovery Rate</h3><p>The share of eligible discovery sessions in which a player takes a meaningful action on a relevant game they report not previously knowing.</p><p>Predefine a qualifying action, such as a wishlist addition, follow, or demo start, and validate relevance with lightweight player feedback.</p></div>
        <dl className={s.stakeholders}><div><dt>Secondary metrics</dt><dd>Demo starts, wishlist additions, previously unseen titles explored, repeat use, and catalogue coverage.</dd></div><div><dt>Guardrails</dt><dd>Recommendation satisfaction, abandonment, latency, inappropriate content exposure, and downstream purchase or refund quality.</dd></div><div><dt>Readout</dt><dd>Compare groups over a predefined window. Check differences by prior familiarity and developer audience size; use uncertainty intervals, not isolated percentage lifts.</dd></div></dl>
      </section>
      <section className={s.analysis} aria-labelledby="tradeoffs-title">
        <h2 id="tradeoffs-title">Risks and trade-offs</h2><div className={s.analyticColumns}><div><h3>Keep a quality threshold</h3><p>Exposure balancing needs quality constraints. A lesser-known game is not automatically the right game.</p></div><div><h3>Keep preferences brief</h3><p>Keep preferences lightweight. Avoid overreacting to a single rejection or narrowing the queue too quickly.</p></div></div>
      </section>
    </CaseReport>
  );
}

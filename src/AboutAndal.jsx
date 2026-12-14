import React from "react";
import { andalStory } from "./data/andalStory.js";

function StoryParagraphs({ paragraphs }) {
  return paragraphs.map((paragraph, index) => (
    <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
  ));
}

function StoryDivider() {
  return (
    <div aria-hidden="true" className="story-divider">
      <span />
      <span className="story-divider-mark">✦</span>
      <span />
    </div>
  );
}

function AboutAndal() {
  return (
    <article className="about-andal-page">
      <header className="story-page-heading">
        <p className="eyebrow">The poet-saint of Srivilliputhur</p>
        <h1>The Story of Sri Andal</h1>
        <StoryDivider />
        <p className="story-page-subtitle">
          A life of devotion, poetry, and loving surrender
        </p>
      </header>

      <section aria-labelledby="andal-introduction" className="story-section story-introduction">
        <p className="eyebrow">A beloved Alvar saint</p>
        <h2 id="andal-introduction">Who is Sri Andal?</h2>
        <StoryParagraphs paragraphs={andalStory.introduction} />
      </section>

      <StoryDivider />

      <section aria-labelledby="andal-history" className="story-section">
        <p className="eyebrow">Her beginnings and devotion</p>
        <h2 id="andal-history">The Divine Story of Godadevi</h2>
        <div className="history-layout">
          <figure className="temple-artwork">
            <img
              alt="Traditional South Indian temple scene depicting Andal"
              decoding="async"
              src="/images/andal-temple-story-enhanced.png"
            />
            <figcaption>Andal in the temple town of Srivilliputhur</figcaption>
          </figure>
          <div className="story-copy">
            <StoryParagraphs paragraphs={andalStory.historyAndEarlyLife} />
          </div>
        </div>
      </section>

      <StoryDivider />

      <section aria-labelledby="andal-ranganatha" className="story-section story-ranganatha">
        <p className="eyebrow">A devotion remembered through a garland</p>
        <h2 id="andal-ranganatha">A Garland Offered with Love</h2>
        <div className="story-copy">
          <StoryParagraphs paragraphs={andalStory.andalAndRanganatha} />
        </div>
        <blockquote className="garland-quote">
          <span aria-hidden="true">❧</span>
          <p>She used to wear a flower garland first herself and then offer it to God.</p>
          <span aria-hidden="true">❧</span>
        </blockquote>
      </section>
    </article>
  );
}

export default AboutAndal;

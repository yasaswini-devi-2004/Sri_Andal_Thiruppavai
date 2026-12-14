import React, { useEffect, useMemo, useRef, useState } from "react";
import AboutAndal from "./AboutAndal.jsx";
import { paasurams } from "./data/paasurams.js";

function LotusMark() {
  return (
    <svg
      aria-hidden="true"
      className="lotus-mark"
      viewBox="0 0 48 48"
      fill="none"
    >
      <path d="M24 37C15 32 14 23 24 11c10 12 9 21 0 26Z" />
      <path d="M23 37C11 37 7 30 9 20c9 2 14 8 14 17Z" />
      <path d="M25 37c12 0 16-7 14-17-9 2-14 8-14 17Z" />
      <path d="M8 38h32" />
    </svg>
  );
}

function MangoToran() {
  return (
    <div className="toran" aria-hidden="true">
      {Array.from({ length: 19 }, (_, index) => (
        <span className="toran-leaf" key={index} />
      ))}
    </div>
  );
}

function SearchBox({ onChoose }) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];

    const number = value.match(/^\s*(?:paa?s?uram\s*)?(\d{1,2})\s*$/i);
    if (number) {
      const match = paasurams.find((item) => item.id === Number(number[1]));
      return match ? [match] : [];
    }

    return paasurams
      .filter((item) => item.title.toLowerCase().includes(value))
      .slice(0, 5);
  }, [query]);

  function choose(item) {
    onChoose(item.id);
    setQuery("");
    setSubmitted(false);
    setFocused(false);
    inputRef.current?.blur();
  }

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (suggestions.length === 1) choose(suggestions[0]);
    else if (suggestions.length > 1) choose(suggestions[0]);
  }

  const showResults = focused && query.trim().length > 0;
  const noMatch = submitted && query.trim().length > 0 && suggestions.length === 0;

  return (
    <form className="search-wrap" onSubmit={submit} role="search">
      <label className="sr-only" htmlFor="paasuram-search">
        Search the thirty paasurams
      </label>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="search-icon">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </svg>
      <input
        autoComplete="off"
        id="paasuram-search"
        onBlur={() => window.setTimeout(() => setFocused(false), 120)}
        onChange={(event) => {
          setQuery(event.target.value);
          setSubmitted(false);
        }}
        onFocus={() => setFocused(true)}
        placeholder="Find a paasuram..."
        ref={inputRef}
        type="search"
        value={query}
      />
      {showResults && (
        <div className="search-results">
          {suggestions.length ? (
            suggestions.map((item) => (
              <button
                className="search-result"
                key={item.id}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(item)}
                type="button"
              >
                <span className="result-number">{String(item.id).padStart(2, "0")}</span>
                <span>{item.title}</span>
              </button>
            ))
          ) : (
            <p className="search-empty">
              {noMatch
                ? "No paasuram found. Try a number from 1 to 30."
                : "Type a number or title to find a paasuram."}
            </p>
          )}
        </div>
      )}
    </form>
  );
}

function PaasuramNav({ activeId, onChoose }) {
  const mobileMenuRef = useRef(null);

  function choose(id) {
    onChoose(id);
    if (mobileMenuRef.current) mobileMenuRef.current.open = false;
  }

  const links = paasurams.map((item) => (
    <button
      aria-current={activeId === item.id ? "location" : undefined}
      className={`paasuram-link${activeId === item.id ? " is-active" : ""}`}
      key={item.id}
      onClick={() => choose(item.id)}
      type="button"
    >
      <span className="paasuram-link-number">{String(item.id).padStart(2, "0")}</span>
      <span>{item.title}</span>
      <span aria-hidden="true" className="link-flower">
        ✦
      </span>
    </button>
  ));

  return (
    <>
      <aside className="paasuram-sidebar">
        <div className="sidebar-heading">
          <span className="eyebrow">The sacred garland</span>
          <h2>Thirty Paasurams</h2>
        </div>
        <nav aria-label="Thiruppavai paasurams">{links}</nav>
      </aside>
      <details className="mobile-paasurams" ref={mobileMenuRef}>
        <summary>
          <span>
            <span className="eyebrow">Explore the verses</span>
            <strong>
              {String(activeId).padStart(2, "0")} ·{" "}
              {paasurams[activeId - 1]?.title}
            </strong>
          </span>
          <span aria-hidden="true" className="mobile-chevron">
            ⌄
          </span>
        </summary>
        <nav aria-label="Thiruppavai paasurams">{links}</nav>
      </details>
    </>
  );
}

function YouTubePlayer({ item }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="video-frame">
      {isPlaying ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0`}
          title={`Paasuram ${item.id}: ${item.title}, sung by Devotional TV`}
        />
      ) : (
        <button
          aria-label={`Load Paasuram ${item.id} video: ${item.title}`}
          className="video-poster"
          onClick={() => setIsPlaying(true)}
          type="button"
        >
          <img
            alt=""
            loading="lazy"
            src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
          />
          <span aria-hidden="true" className="play-button">
            <svg viewBox="0 0 24 24">
              <path d="M8 5.5v13l10-6.5-10-6.5Z" />
            </svg>
          </span>
          <span className="video-poster-caption">Play devotional recording</span>
        </button>
      )}
    </div>
  );
}

function PaasuramCard({ item, highlighted }) {
  return (
    <article
      className={`paasuram-card reveal${highlighted ? " is-highlighted" : ""}`}
      id={`paasuram-${item.id}`}
    >
      <div className="card-topline">
        <span className="card-kicker">Paasuram {String(item.id).padStart(2, "0")}</span>
        <span aria-hidden="true" className="card-sun">✺</span>
      </div>
      <h2>{item.title}</h2>

      <div className="verse-block">
        <div className="section-label">
          <span className="label-mark">01</span>
          <h3>English transliteration</h3>
        </div>
        <p className="verse-text">{item.verses}</p>
      </div>

      <div className="meaning-block">
        <div className="section-label">
          <span className="label-mark">02</span>
          <h3>The essence</h3>
        </div>
        <p>{item.meaning}</p>
        <a
          className="source-link"
          href={item.sourceUrl}
          rel="noreferrer"
          target="_blank"
        >
          Read the detailed traditional explanation <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="listen-block">
        <div className="section-label">
          <span className="label-mark">03</span>
          <h3>Listen to this paasuram</h3>
        </div>
        <YouTubePlayer item={item} />
        <a
          className="video-source"
          href={item.videoUrl}
          rel="noreferrer"
          target="_blank"
        >
          Watch on YouTube <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function HeroArtwork() {
  return (
    <section aria-label="Sri Andal and Lord Krishna" className="hero-art">
      <div className="hero-art-backdrop" />
      <div className="hero-art-shade" />
      <img
        alt="Traditional devotional painting of Sri Andal beside Lord Krishna"
        className="hero-image"
        src="/images/andal-krishna-clear.png"
      />
      <span aria-hidden="true" className="hero-ornament hero-ornament-left">❧</span>
      <span aria-hidden="true" className="hero-ornament hero-ornament-right">❧</span>
    </section>
  );
}

function App() {
  const isAboutPage =
    window.location.pathname.replace(/\/+$/, "") === "/about-andal";
  const [activeId, setActiveId] = useState(1);
  const [highlightedId, setHighlightedId] = useState(null);
  const [activeTab, setActiveTab] = useState(() => {
    if (isAboutPage) return "about";
    return window.location.hash === "#verses" ||
      /^#paasuram-\d+$/.test(window.location.hash)
      ? "verses"
      : "home";
  });
  const highlightTimer = useRef(null);

  function navigateToPaasuram(id) {
    if (isAboutPage) {
      window.location.href = `/#paasuram-${id}`;
      return;
    }

    const target = document.getElementById(`paasuram-${id}`);
    if (!target) return;

    setActiveTab("verses");
    setActiveId(id);
    setHighlightedId(id);
    window.history.replaceState(null, "", `#paasuram-${id}`);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setHighlightedId(null), 1900);
  }

  useEffect(() => {
    document.title = isAboutPage
      ? "About Sri Andal | Sri Andal Thiruppavai"
      : "Sri Andal Thiruppavai — A Garland of Thirty";
  }, [isAboutPage]);

  useEffect(() => {
    if (isAboutPage) return undefined;

    const cards = document.querySelectorAll(".paasuram-card");
    let activeFrame = 0;
    const updateActivePaasuram = () => {
      activeFrame = 0;
      const headerBottom =
        document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
      const readingSectionTop =
        document.getElementById("verses")?.getBoundingClientRect().top ?? Infinity;
      setActiveTab(readingSectionTop <= headerBottom + 40 ? "verses" : "home");
      const mobileNav = document.querySelector(".mobile-paasurams");
      const mobileNavVisible =
        mobileNav && window.getComputedStyle(mobileNav).display !== "none";
      const mobileNavTop = mobileNav?.getBoundingClientRect().top ?? 0;
      const mobileNavPinned =
        mobileNavVisible && mobileNavTop <= headerBottom + 6;
      const activeLine = mobileNavPinned
        ? (mobileNav?.getBoundingClientRect().bottom ?? headerBottom) + 8
        : headerBottom + 16;
      let nextActiveId = 1;

      cards.forEach((card) => {
        if (card.getBoundingClientRect().top <= activeLine) {
          nextActiveId = Number(card.id.replace("paasuram-", ""));
        }
      });
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        nextActiveId = 30;
      }
      setActiveId(nextActiveId);
    };
    const scheduleActiveUpdate = () => {
      if (!activeFrame) activeFrame = window.requestAnimationFrame(updateActivePaasuram);
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveUpdate);
    scheduleActiveUpdate();

    const requestedPaasuram = window.location.hash.match(/^#paasuram-(\d+)$/);
    if (requestedPaasuram) {
      const requestedId = Number(requestedPaasuram[1]);
      window.requestAnimationFrame(() => {
        const target = document.getElementById(`paasuram-${requestedId}`);
        if (target) {
          setActiveId(requestedId);
          target.scrollIntoView({ block: "start" });
        }
      });
    } else if (window.location.hash === "#verses") {
      window.requestAnimationFrame(() => {
        document.getElementById("verses")?.scrollIntoView({ block: "start" });
      });
    }

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", scheduleActiveUpdate);
      window.removeEventListener("resize", scheduleActiveUpdate);
      if (activeFrame) window.cancelAnimationFrame(activeFrame);
      window.clearTimeout(highlightTimer.current);
    };
  }, [isAboutPage]);

  return (
    <>
      <header className="site-header">
        <MangoToran />
        <div className="nav-inner">
          <a aria-label="Sri Andal Thiruppavai home" className="brand" href="/">
            <LotusMark />
            <span>
              <strong>Sri Andal</strong>
              <small>Thiruppavai</small>
            </span>
          </a>
          <nav aria-label="Main navigation" className="main-nav">
            <a
              aria-current={activeTab === "home" ? "page" : undefined}
              className={activeTab === "home" ? "is-active" : undefined}
              href="/"
            >
              Home
            </a>
            <a
              aria-current={activeTab === "about" ? "page" : undefined}
              className={activeTab === "about" ? "is-active" : undefined}
              href="/about-andal"
            >
              About Andal
            </a>
            <a
              aria-current={activeTab === "verses" ? "location" : undefined}
              className={activeTab === "verses" ? "is-active" : undefined}
              href={isAboutPage ? "/#verses" : "#verses"}
              onClick={() => setActiveTab("verses")}
            >
              30 Paasurams
            </a>
          </nav>
          <div className="nav-tools">
            <SearchBox onChoose={navigateToPaasuram} />
            <img
              alt=""
              className="header-andal-icon"
              src="/images/andal-mark.png"
            />
          </div>
        </div>
      </header>

      <main>
        <HeroArtwork />
        {isAboutPage ? (
          <AboutAndal />
        ) : (
          <>
            <section className="hero-intro">
              <p className="eyebrow">A devotional journey through Margazhi</p>
              <h1>Sri Andal <em>Thiruppavai</em></h1>
              <div aria-hidden="true" className="ornamental-divider">
                <span />
                <LotusMark />
                <span />
              </div>
              <p className="hero-subtitle">The divine garland of thirty sacred paasurams</p>
              <p className="hero-copy">
                Step into Andal’s song of longing, fellowship, and loving surrender to
                Lord Krishna.
              </p>
              <a
                className="gold-button"
                href="#verses"
                onClick={() => setActiveTab("verses")}
              >
                Begin the journey <span aria-hidden="true">↓</span>
              </a>
            </section>

            <section className="reading-section" id="verses">
              <div className="reading-heading reveal">
                <p className="eyebrow">Read, reflect, listen</p>
                <h2>The sacred verses</h2>
                <p>
                  Each dawn of Margazhi brings one verse. Explore the complete
                  garland below.
                </p>
              </div>
              <div className="reading-layout">
                <PaasuramNav activeId={activeId} onChoose={navigateToPaasuram} />
                <div className="paasuram-list">
                  {paasurams.map((item) => (
                    <PaasuramCard
                      highlighted={highlightedId === item.id}
                      item={item}
                      key={item.id}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <img
          alt="Sri Andal"
          className="footer-andal-icon"
          src="/images/andal-mark.png"
        />
        <p className="footer-title">Sri Andal Thiruppavai</p>
        <p className="footer-blessing">
          May the divine grace of Sri Andal and Lord Krishna always be with us.
        </p>
        <div aria-hidden="true" className="footer-rule">
          <span />
          <span>❧</span>
          <span />
        </div>
        <p className="copyright">Made by Yasaswini with love <span>♥</span></p>
        <p className="attribution">
          Transliteration and detailed explanations from{" "}
          <a href="https://www.mahavishnuinfo.org/2022/12/thiruppavai-in-english-and-meaning-1.html?m=1" rel="noreferrer" target="_blank">
            Sri Mahavishnu Info
          </a>
          ; the brief reflections on this page are original summaries.
        </p>
      </footer>
    </>
  );
}

export default App;

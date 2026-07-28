"use client";

import { useEffect, useRef, useState } from "react";
import { FavoriteButton } from "../components/favorite-button";
import { Icon } from "../components/icons";
import { AUTHORS, FAMOUS_AUTHORS, SPEAK_WITH_AUTHORS } from "../lib/authors";
import {
  assetFor,
  BOOKS,
  coverFor,
  getBook,
  RECOMMENDATION_CAROUSEL,
  SHELVES,
  type Book,
  type ShelfDefinition,
} from "../lib/catalog";
import { NAVIGATION_ITEMS } from "../lib/navigation";

function Sidebar({ open, close }: Readonly<{ open: boolean; close: () => void }>) {
  const [activeTarget, setActiveTarget] = useState("browse");

  useEffect(() => {
    const syncHash = () => {
      const target = window.location.hash.slice(1);
      if (NAVIGATION_ITEMS.some(item => item.target === target)) setActiveTarget(target);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <button type="button" className="mobileClose" onClick={close} aria-label="Close navigation"><Icon name="close" /></button>
      <a className="brand" href="#browse" onClick={() => setActiveTarget("browse")}><span><Icon name="book" /></span><b>Chai</b> Reader</a>
      <nav aria-label="Primary navigation">
        {NAVIGATION_ITEMS.map(item => (
          <a
            className={activeTarget === item.target ? "active" : ""}
            href={`#${item.target}`}
            key={item.target}
            onClick={() => { setActiveTarget(item.target); close(); }}
          >
            <span className="navIcon" aria-hidden="true"><Icon name={item.icon} /></span>{item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function BookCard({ book, showFavorite = true }: Readonly<{ book: Book; showFavorite?: boolean }>) {
  return (
    <article className="bookCard">
      <div className="cover" style={{ aspectRatio: "150 / 224" }}>
        <img src={coverFor(book.id)} alt={`Cover of ${book.title}`} />
        {showFavorite && <FavoriteButton label={book.title} className="heart" selectedClassName="liked" />}
      </div>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <a href="#">English / Read</a>
      <a className="read readLink" href={`/book/${book.id}`} aria-label={`Read and chat about ${book.title}`}>Read &amp; Chat</a>
    </article>
  );
}

function Shelf({ shelf, query, showFavorite = true }: Readonly<{ shelf: ShelfDefinition; query: string; showFavorite?: boolean }>) {
  const visibleBooks = shelf.bookIds
    .map(id => getBook(id))
    .filter(book => book !== undefined)
    .filter(book => `${book.title} ${book.author}`.toLowerCase().includes(query));
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * 500, behavior: "smooth" });

  return (
    <section className="shelf" id={shelf.id}>
      <header>
        <div><h2>{shelf.title}</h2><p>Trending books among readers</p></div>
        <div className="shelfControls">
          <button type="button" className="previous" onClick={() => scroll(-1)} aria-label={`Previous ${shelf.title}`}><Icon name="chevron" /></button>
          <button type="button" onClick={() => scroll(1)} aria-label={`Next ${shelf.title}`}><Icon name="chevron" /></button>
        </div>
      </header>
      {visibleBooks.length ? (
        <div className="bookRow" id={`${shelf.id}-row`} ref={rowRef}>
          {visibleBooks.map((book, index) => <BookCard book={book} showFavorite={showFavorite} key={`${book.id}-${index}`} />)}
        </div>
      ) : (
        <div className="empty"><Icon name="search" /><b>No books found here</b><p>Try another title or author.</p></div>
      )}
    </section>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="heroCopy">
        <h1>The Echo of our <em>Silent Pages</em></h1>
        <p>A global publishing technology pavilion designed to run alongside<br />major international book fairs</p>
        <a href="#new-arrivals">Explore More <span aria-hidden="true">⟶</span></a>
      </div>
      <div className="heroArt">
        <img className="heroBubbles" src="/assets/hero/bubble-rings.png" alt="" />
        <img className="heroOutline" src="/assets/hero/blob-outline.png" alt="" />
        <img className="heroFill" src="/assets/hero/blob-fill.png" alt="" />
        <img className="heroBook" src="/assets/hero/life-of-the-wild-book.png" alt="Life of the Wild by Sanchit Howdy" />
      </div>
    </section>
  );
}

function RecommendationCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>();
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(RECOMMENDATION_CAROUSEL.length - 1, index));
    const track = trackRef.current;
    const slide = track?.querySelectorAll<HTMLElement>(".promoSlide")[nextIndex];
    setActiveIndex(nextIndex);
    if (track && slide) track.scrollTo({ left: slide.offsetLeft - track.clientLeft, behavior: "smooth" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reconcile = () => {
      const slides = Array.from(track.querySelectorAll<HTMLElement>(".promoSlide"));
      const nearest = slides.reduce((best, slide, index) =>
        Math.abs(slide.offsetLeft - track.clientLeft - track.scrollLeft) <
        Math.abs(slides[best].offsetLeft - track.clientLeft - track.scrollLeft) ? index : best, 0);
      setActiveIndex(nearest);
    };
    const handleScroll = () => {
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(reconcile, 140);
    };
    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      clearTimeout(settleTimer.current);
    };
  }, []);

  return (
    <section className="recommendations" aria-label="Recommended books">
      <div
        className="promoTrack"
        ref={trackRef}
        tabIndex={0}
        onKeyDown={event => {
          if (event.key === "ArrowRight") { event.preventDefault(); goTo(activeIndex + 1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); goTo(activeIndex - 1); }
        }}
      >
        {RECOMMENDATION_CAROUSEL.map((recommendation, index) => (
          <div className="promoSlide" key={recommendation.tone}>
            <article className={`promo ${recommendation.tone}`}>
              <div><h2>Recommended For You</h2><p>A global publishing technology pavilion designed to run alongside major international book fairs.</p></div>
              <div className="promoCovers">{recommendation.bookIds.map(id => (
                <div className="miniCover" key={id}><img src={assetFor(id)} alt={`Cover of ${BOOKS[id].title}`} /></div>
              ))}</div>
            </article>
            {index === activeIndex && index > 0 && <button type="button" className="promoArrow previous" onClick={() => goTo(index - 1)} aria-label="Previous recommendation card"><Icon name="chevron" /></button>}
            {index === activeIndex && index < RECOMMENDATION_CAROUSEL.length - 1 && <button type="button" className="promoArrow next" onClick={() => goTo(index + 1)} aria-label="Next recommendation card"><Icon name="chevron" /></button>}
          </div>
        ))}
      </div>
    </section>
  );
}

function AuthorShelf() {
  return (
    <section className="shelf authorShelf" id="famous-authors">
      <header><div><h2>Famous Authors</h2></div></header>
      <div className="authorRow">{FAMOUS_AUTHORS.map((entry, index) => {
        const author = AUTHORS[entry.slug];
        return (
          <article className="author" key={`${entry.slug}-${index}`}>
            <a className="authorProfileLink" href={`/author/${author.slug}`} aria-label={`View ${author.name}'s author profile`}>
              <div className="portrait"><img src={assetFor(entry.portraitId)} alt={`Portrait of ${author.name}`} /></div>
              <p>{author.name}</p>
            </a>
          </article>
        );
      })}</div>
    </section>
  );
}

function SpeakWithAuthors() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * 248, behavior: "smooth" });

  return (
    <section className="shelf speakShelf" id="speak-with-authors">
      <header>
        <div><h2>Speak with Authors</h2></div>
        <div className="shelfControls">
          <button type="button" className="previous" onClick={() => scroll(-1)} aria-label="Previous Speak with Authors cards"><Icon name="chevron" /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next Speak with Authors cards"><Icon name="chevron" /></button>
        </div>
      </header>
      <div className="speakRow" id="speak-with-authors-row" ref={rowRef}>
        {SPEAK_WITH_AUTHORS.map(entry => {
          const author = AUTHORS[entry.slug];
          const book = BOOKS[entry.bookId];
          return (
            <article className="authorBookPair" key={entry.slug}>
              <div className="pairMedia">
                <a className="pairAuthorLink" href={`/author/${author.slug}`} aria-label={`View ${author.name}'s author profile`}>
                  <img className="pairPortrait" src={assetFor(author.portraitId)} alt={`Portrait of ${author.name}`} />
                </a>
                <div className="pairBookWrap">
                  <img className="pairBook" src={assetFor(book.id)} alt={`Cover of ${book.title}`} />
                  <FavoriteButton label={book.title} className="speakFavorite" selectedClassName="selected" />
                </div>
              </div>
              <div className="pairDetails">
                <strong>{book.title}</strong>
                <a className="pairNameLink" href={`/author/${author.slug}`}>by {author.name}</a>
                <button type="button" className="read">Chat with Me</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  return (
    <div className="app">
      <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />
      {menuOpen && <button type="button" className="backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
      <main id="browse">
        <header className="topbar">
          <button type="button" className="menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
          <label className="search"><span><Icon name="search" /></span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search book title or author..." /></label>
          <button type="button" className="iconBtn" aria-label="Favorites"><Icon name="heart" /></button>
          <button type="button" className="iconBtn" aria-label="Cart"><Icon name="cart" /></button>
          <button type="button" className="login">Login</button>
        </header>
        <p className="srOnly" aria-live="polite">{query ? `Showing books matching ${search.trim()}` : "Showing all books"}</p>
        <Hero />
        <section className="genres" id="kids">
          <h2>Dive into Different Genres</h2>
          <div>{["People", "History", "Politics", "Kids", "Education"].map((genre, index) => (
            <button type="button" style={{ backgroundImage: `linear-gradient(#0005,#0005),url(${assetFor([4, 6, 0, 3, 3][index])})` }} key={genre}>{genre}</button>
          ))}</div>
        </section>
        <Shelf shelf={SHELVES[0]} query={query} showFavorite={false} />
        <RecommendationCarousel />
        <Shelf shelf={SHELVES[1]} query={query} />
        <SpeakWithAuthors />
        {SHELVES.slice(2, 4).map(shelf => <Shelf key={shelf.id} shelf={shelf} query={query} />)}
        <AuthorShelf />
        {SHELVES.slice(4).map(shelf => <Shelf key={shelf.id} shelf={shelf} query={query} />)}
        <footer id="settings"><b>Chai Reader</b><span>Stories taste better together.</span><small>Copyright 2026 Chai Reader</small></footer>
      </main>
    </div>
  );
}

import { useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Card } from "../../lib/moviemax.server";

export function TitleLink({ card, children, className }: { card: Card; children: ReactNode; className?: string }) {
  const extra = className ? { className } : {};
  if (card.lang === "luganda") {
    return (
      <Link to="/vj/$kind/$id" params={{ kind: card.kind === "series" ? "tv-shows" : "movies", id: card.id }} {...extra}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/movie/$id" params={{ id: card.id }} {...extra}>
      {children}
    </Link>
  );
}

function badge(card: Card): string {
  if (card.lang === "luganda") return card.vj ?? "Luganda";
  return card.kind === "series" ? "TV Series" : "Movie";
}

export function MovieCard({ card, featured = false }: { card: Card; featured?: boolean }) {
  return (
    <article className="item movies float-left relative">
      <div className="poster float-left h-full overflow-hidden relative">
        {card.poster && <img src={card.poster} alt={card.title} loading="lazy" />}
        {card.rating && (
          <div className="rating bottom-0 absolute right-0">
            <Star size={12} className="mmx-ico" /> {card.rating}
          </div>
        )}
        {featured ? (
          <div className="featu left-0 absolute top-0">Trending</div>
        ) : (
          <div className="mepo left-[5px] absolute top-[5px]">
            <span className="quality float-left">{badge(card)}</span>
          </div>
        )}
        <TitleLink card={card}>
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </TitleLink>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <TitleLink card={card}>{card.title}</TitleLink>
        </h3>
        <span>{card.year ?? " "}</span>
      </div>
    </article>
  );
}

export function MovieGrid({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <div className="mmx-note">Nothing to show here yet.</div>;
  }
  return (
    <div className="items float-left w-full">
      {cards.map((c) => (
        <MovieCard card={c} key={`${c.lang}-${c.kind}-${c.id}`} />
      ))}
    </div>
  );
}

export function SectionHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header>
      <h2>{title}</h2>
      {children}
    </header>
  );
}

/** Horizontal row of cards with previous / next buttons (the Featured strip). */
export function CardCarousel({ title, cards }: { title: string; cards: Card[] }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <>
      <header>
        <h2>{title}</h2>
        <div className="nav_items_module float-right">
          <a className="btn float-left" role="button" aria-label={`Previous ${title}`} onClick={() => move(-1)}>
            <ChevronLeft size={16} className="mmx-ico" />
          </a>
          <a className="btn float-left" role="button" aria-label={`Next ${title}`} onClick={() => move(1)}>
            <ChevronRight size={16} className="mmx-ico" />
          </a>
        </div>
      </header>
      <div className="items featured float-left relative w-full">
        <div className="mmx-track" ref={track}>
          {cards.map((c) => (
            <div className="mmx-feat" key={`${c.kind}-${c.id}`}>
              <MovieCard card={c} featured />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Pager({
  page,
  lastPage,
  hasMore,
  link,
}: {
  page: number;
  lastPage: number | null;
  hasMore: boolean;
  link: (page: number, children: ReactNode, className?: string) => ReactNode;
}) {
  if (page <= 1 && !hasMore) return null;
  return (
    <div className="pagination float-left w-full">
      <span>{lastPage ? `Page ${page} of ${lastPage}` : `Page ${page}`}</span>
      {page > 1 && link(page - 1, <ChevronLeft size={14} className="mmx-ico" aria-label="Previous page" />, "arrow_pag")}
      {page > 1 && link(page - 1, page - 1)}
      <span className="current">{page}</span>
      {hasMore && link(page + 1, page + 1)}
      {hasMore && link(page + 1, <ChevronRight size={14} className="mmx-ico" aria-label="Next page" />, "arrow_pag")}
    </div>
  );
}

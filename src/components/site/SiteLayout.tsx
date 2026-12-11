import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, Menu, Search, Star, User, X } from "lucide-react";
import themeCss from "../../styles/pages/index.css?raw";
import extraCss from "../../styles/pages/extra.css?raw";
import { ENGLISH_GENRES, filtersQuery, sidebarQuery } from "../../lib/moviemax.queries";
import { LoginModal } from "./LoginModal";
import { MobileBottomNav } from "./MobileBottomNav";

function SearchForm({ className, onDone }: { className?: string; onDone?: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    if (!text) return;
    onDone?.();
    void navigate({ to: "/search", search: { q: text } });
  };
  return (
    <form className={className} onSubmit={submit} role="search">
      <input
        type="text"
        placeholder="Search..."
        aria-label="Search movies and series"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoComplete="off"
      />
      <button
        className="search-button cursor-pointer absolute right-0 top-0 [&:focus]:outline-none!"
        type="submit"
        aria-label="Search"
      >
        <Search size={16} className="mmx-ico" />
      </button>
    </form>
  );
}

function Logo() {
  return (
    <Link to="/" className="mmx-logo" aria-label="ZuzoFlix home">
      <svg viewBox="0 0 44 40" width="26" height="24" aria-hidden="true">
        <g fill="currentColor" transform="skewX(-12) translate(6 0)">
          <rect x="2" y="20" width="9" height="16" rx="2" />
          <rect x="15" y="11" width="9" height="25" rx="2" />
          <rect x="28" y="3" width="9" height="33" rx="2" />
        </g>
      </svg>
      ZUZOFLIX
    </Link>
  );
}

/** MovieMax's live filter values; the built-in list is used until the page has loaded in the browser. */
function useFilters() {
  const { data } = useQuery(filtersQuery);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const live = ready ? data : undefined;
  return { genres: live?.genres ?? [...ENGLISH_GENRES], countries: live?.countries ?? [] };
}

const caret = <ChevronDown size={12} className="mmx-ico mmx-caret" />;

function Header({ onLogin }: { onLogin: () => void }) {
  const { genres, countries } = useFilters();
  return (
    <header className="main [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left h-[70px] fixed z-104" id="header">
      <div className="hbox h-[70px] relative">
        <div className="logo float-left text-center">
          <Logo />
        </div>
        <div className="head-main-nav float-left">
          <div>
            <ul className="main-header float-left" id="main_header">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="menu-item-has-children">
                <Link to="/english">English {caret}</Link>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[200px] absolute top-[70px]">
                  <li>
                    <Link to="/english" search={{ type: "movie" }}>Movies</Link>
                  </li>
                  <li>
                    <Link to="/english" search={{ type: "series" }}>TV Series</Link>
                  </li>
                  <li>
                    <Link to="/english" search={{ type: "anime" }}>Anime</Link>
                  </li>
                  <li>
                    <Link to="/english" search={{ type: "trending" }}>Trending</Link>
                  </li>
                </ul>
              </li>
              <li className="menu-item-has-children">
                <Link to="/luganda">Luganda {caret}</Link>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[200px] absolute top-[70px]">
                  <li>
                    <Link to="/luganda" search={{ kind: "movies" }}>Movies</Link>
                  </li>
                  <li>
                    <Link to="/luganda" search={{ kind: "tv-shows" }}>TV Series</Link>
                  </li>
                </ul>
              </li>
              <li className="menu-item-has-children">
                <Link to="/english">Genre {caret}</Link>
                <ul className="sub-menu mmx-mega [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] absolute top-[70px]">
                  <li>
                    <h4>Genres</h4>
                    <div className="mmx-mega-grid">
                      {genres.map((g) => (
                        <Link key={g} to="/english" search={{ genre: g }}>
                          {g}
                        </Link>
                      ))}
                    </div>
                  </li>
                  {countries.length > 0 && (
                    <li>
                      <h4>Countries</h4>
                      <div className="mmx-mega-grid">
                        {countries.map((c) => (
                          <Link key={c} to="/english" search={{ country: c }}>
                            {c}
                          </Link>
                        ))}
                      </div>
                    </li>
                  )}
                  <li>
                    <h4>Sort</h4>
                    <div className="mmx-mega-grid">
                      <Link to="/english" search={{ sort: "Latest" }}>Latest</Link>
                      <Link to="/english" search={{ sort: "Rating" }}>Top rated</Link>
                      <Link to="/english">Hottest</Link>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <div className="headitems float-right relative">
          <div className="search" id="advc-menu">
            <SearchForm />
          </div>
          <button type="button" className="mmx-login-btn" onClick={onLogin}>
            <User size={15} /> Login
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileHeader({ onLogin }: { onLogin: () => void }) {
  const { genres } = useFilters();
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const close = () => setOpen(null);
  return (
    <div>
      <header className="responsive [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left">
        <div className="nav float-left">
          <button
            type="button"
            className="aresp"
            aria-label="Menu"
            aria-expanded={open === "menu"}
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            {open === "menu" ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="search float-right">
          <button
            type="button"
            className="aresp"
            aria-label="Open search"
            aria-expanded={open === "search"}
            onClick={() => setOpen(open === "search" ? null : "search")}
          >
            <Search size={20} />
          </button>
        </div>
        <div className="logo text-center">
          <Logo />
        </div>
      </header>
      {open === "search" && <MobileSearch onDone={close} />}
      {open === "menu" && (
        <nav className="mmx-mobile-menu" aria-label="Main">
          <Link to="/" onClick={close}>Home</Link>
          <Link to="/english" onClick={close}>English</Link>
          <Link className="sub" to="/english" search={{ type: "movie" }} onClick={close}>Movies</Link>
          <Link className="sub" to="/english" search={{ type: "series" }} onClick={close}>TV Series</Link>
          <Link className="sub" to="/english" search={{ type: "trending" }} onClick={close}>Trending</Link>
          <Link to="/luganda" onClick={close}>Luganda</Link>
          <Link className="sub" to="/luganda" search={{ kind: "movies" }} onClick={close}>Movies</Link>
          <Link className="sub" to="/luganda" search={{ kind: "tv-shows" }} onClick={close}>TV Series</Link>
          <Link to="/english" onClick={close}>Genre</Link>
          <div className="mmx-mobile-genres">
            {genres.map((g) => (
              <Link key={g} to="/english" search={{ genre: g }} onClick={close}>
                {g}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="mmx-mobile-login"
            onClick={() => {
              close();
              onLogin();
            }}
          >
            <User size={16} /> Login
          </button>
        </nav>
      )}
    </div>
  );
}

function MobileSearch({ onDone }: { onDone: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <form
      className="mmx-mobile-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const text = q.trim();
        if (!text) return;
        onDone();
        void navigate({ to: "/search", search: { q: text } });
      }}
    >
      <input
        type="text"
        autoFocus
        placeholder="Search..."
        aria-label="Search movies and series"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit" className="mmx-btn on">Search</button>
    </form>
  );
}

function Sidebar() {
  const { data } = useQuery(sidebarQuery);
  const latest = data?.latest ?? [];
  return (
    <div className="sidebar right scrolling float-right h-full overflow-hidden right-0 top-0">
      <div>
        {latest.length > 0 && (
          <aside className="widget float-left">
            <h2 className="widget-title block float-left overflow-hidden relative">Latest Luganda</h2>
            <div className="dtw_content">
              {latest.map((c) => (
                <article className="w_item_b mmx-side-item float-left relative" key={c.id}>
                  <Link
                    to="/vj/$kind/$id"
                    params={{ kind: c.kind === "series" ? "tv-shows" : "movies", id: c.id }}
                  >
                    <div className="image left-0 overflow-hidden absolute top-0">
                      {c.poster && <img src={c.poster} alt={c.title} width={74} height={110} referrerPolicy="no-referrer" />}
                    </div>
                    <div className="data float-left">
                      <h3>{c.title}</h3>
                      <span className="wdate float-left">{c.vj ?? c.year}</span>
                      {c.rating && (
                        <span className="wextra float-left">
                          <b>
                            <Star size={11} className="mmx-ico" /> {c.rating}
                          </b>
                        </span>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </aside>
        )}
        <aside className="widget_text widget float-left">
          <h2 className="widget-title block float-left overflow-hidden relative">Categories</h2>
          <div className="textwidget float-left">
            <aside className="widget float-left" id="categories-2">
              <ul>
                {ENGLISH_GENRES.map((g) => (
                  <li className="overflow-hidden text-ellipsis whitespace-nowrap" key={g}>
                    <Link to="/english" search={{ genre: g }}>{g}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [login, setLogin] = useState(false);
  return (
    <>
      <style>{themeCss}</style>
      <style>{extraCss}</style>
      <div id="dt_contenedor">
        <Header onLogin={() => setLogin(true)} />
        <MobileHeader onLogin={() => setLogin(true)} />
        <LoginModal open={login} onOpenChange={setLogin} />
        <div id="contenedor">
          <div className="module float-left min-h-[812px] relative w-full">
            <div className="content right float-left">{children}</div>
            <Sidebar />
          </div>
        </div>
        <footer className="main float-left">
          <div className="fbox">
            <div className="fcmpbox [box-shadow:rgba(0,0,0,0.7)_0px_10px_25px_-7px] float-left">
              <div className="copy float-left">
                <Link to="/">ZUZOFLIX</Link> — English and Luganda movies and TV series.
              </div>
              <span className="top-page float-right">
                <a
                  id="top-page"
                  role="button"
                  aria-label="Back to top"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <ChevronUp size={18} className="mmx-ico" />
                </a>
              </span>
            </div>
          </div>
        </footer>
        <MobileBottomNav />
      </div>
    </>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return (
    <SiteLayout>
      <div className="mmx-note">
        <h2>Movies could not be loaded right now</h2>
        <p>Please try again in a moment.</p>
        <div className="mmx-btns">
          <button
            type="button"
            className="mmx-btn on"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
        </div>
      </div>
    </SiteLayout>
  );
}

export function RouteNotFound() {
  return (
    <SiteLayout>
      <div className="mmx-note">
        <h2>Title not found</h2>
        <p>This movie or series is no longer available.</p>
        <div className="mmx-btns">
          <Link to="/" className="mmx-btn on">Go home</Link>
        </div>
      </div>
    </SiteLayout>
  );
}

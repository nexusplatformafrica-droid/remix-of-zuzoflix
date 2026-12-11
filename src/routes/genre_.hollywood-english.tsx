import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/genre.hollywood-english.css?raw";

export const Route = createFileRoute("/genre_/hollywood-english")({
  head: () => ({ meta: [{ title: "Hollywood English Archives | MLWBD.COM" }] }),
  staticData: { importedDocument: { html: { "lang": "en-US" }, body: { "data-data-mask": "clear" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="dt_contenedor">
        <ImportedHeader />
        <div>
          <header className="responsive [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left w-full">
            <div className="nav float-left">
              <a className="aresp nav-resp" />
            </div>
            <div className="search float-right">
              <a className="aresp search-resp" />
            </div>
            <div className="logo text-center w-full">
              <a href="/">
                <img alt="MLWBD.COM" />
              </a>
            </div>
          </header>
          <div className="search_responsive float-left relative w-full">
            <form className="form-resp-ab float-left relative w-full [transition:top_0.4s_ease-in-out]" method="get" id="form-search-resp">
              <input type="text" placeholder="Search..." name="s" id="ms" defaultValue="" autoComplete="off" />
              <button className="search-button cursor-pointer absolute right-0 top-0" type="submit">
                <span className="icon-search3" />
              </button>
            </form>
            <div className="live-search float-left absolute top-[54px] w-full z-104" />
          </div>
          <div className="menuresp hidden float-left relative w-full" id="arch-menu">
            <div className="menu [box-shadow:rgba(0,0,0,0.52)_0px_10px_20px_-3px] left-0 absolute top-0 w-full z-103">
              <div>
                <ul className="resp float-left" id="main_header">
                  <li className="genres menu-item-has-children w-full">
                    <a href="#">Movies</a>
                    <ul className="sub-menu float-left w-full">
                      <li className="w-1/2">
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                      </li>
                      <li className="current-menu-item w-1/2">
                        <a aria-current="page" href="#">English (Hollywood)</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/tamil">Tamil</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/telugu">Telugu</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/malayalam">Malayalam</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/kannada">Kannada</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/korean">Korean</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/turkish">Turkish</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/spanish">Spanish</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/dual-audio">Dual Audio</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/hevc-collection">HEVC Collection</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/tv-web-series">Tv &amp; Web Series</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/pakistani-movies">Pakistani Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/tv-show">TV Show</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/others">Others</a>
                      </li>
                    </ul>
                  </li>
                  <li className="genres menu-item-has-children w-full">
                    <a href="#">Genres</a>
                    <ul className="sub-menu float-left w-full">
                      <li className="w-1/2">
                        <a href="/genre/anime">Anime</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/action">Action</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/adventure">Adventure</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/biographical">Biography</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/comedy">Comedy</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/crime">Crime</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/documentary">Documentary</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/drama">Drama</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/fantasy">Fantasy</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/horror">Horror</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/mystery">Mystery</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/psychological">Psychological</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/romance">Romance</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/sci-fi">Sci-Fi</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/thriller">Thriller</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/sports">Sports</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/war">War</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/western">Western</a>
                      </li>
                    </ul>
                  </li>
                  <li className="menu-item-has-children w-full">
                    <a href="#">Special Categories</a>
                    <ul className="sub-menu float-left w-full">
                      <li className="w-1/2">
                        <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                      </li>
                    </ul>
                  </li>
                  <li className="w-full">
                    <a href="https://mlwbd.love/">Fojik</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div id="contenedor">
          <div className="module float-left min-h-[812px] relative w-full">
            <div className="content right float-left">
              <header>
                <h1>Hollywood English</h1>
              </header>
              <div className="desc_category float-left w-full" />
              <div className="items float-left w-full">
                <ImportedArticle />
                <ImportedArticle2 />
                <ImportedArticle3 />
                <article className="item movies float-left relative" id="post-118817">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Klara and the Sun (2026) WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/klara-and-the-sun-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/klara-and-the-sun-2026-web-dl-480p-720p-1080p-gdrive">Klara and the Sun (2026) WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 21, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Klara and the Sun (2026) WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>116 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   When Klara, an Artificial Friend who wants nothing more than to find the perfect home, meets Josie, each immediately senses a ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle4 />
                <ImportedArticle5 />
                <article className="item movies float-left relative" id="post-118562">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete & S02 1-5 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-institute">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-institute">The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete &amp; S02 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete &amp; S02 1-5 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A teen genius wakes up in a strange place full of children who got there the same way he did, and who all, like him, possess ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle6 />
                <ImportedArticle7 />
                <ImportedArticle8 />
                <ImportedArticle9 />
                <ImportedArticle10 />
                <ImportedArticle11 />
                <article className="item movies float-left relative" id="post-117452">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]" />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/tulsa-king-season-4">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/tulsa-king-season-4">Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span className="imdb">IMDb: 8.2</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Telsa King : Following his release from prison, mafia capo Dwight “The General” Manfredi is exiled to Tulsa, ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118209">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/12-12-12">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/12-12-12">12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   121212 : Three intertwined timelines follow the planning and execution of a daring heist in Zurich and its aftermath as an FBI ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-87590">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete & S04 Epi 1-3 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/yellowjackets">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/yellowjackets">Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete &amp; S04 Epi 1-3 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete &amp; S04 Epi 1-3 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span className="imdb">IMDb: 8.2</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A wildly talented high school girl soccer team becomes the (un)lucky survivors of a plane crash deep in the Canadian wilderness.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118727">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/pride-and-prejudice-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pride-and-prejudice-2026">Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Pride &amp; Prejudice : Elizabeth Bennet and wealthy landowner Fitzwilliam Darcy navigate pride and prejudice as obstacles in ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle12 />
                <ImportedArticle13 />
                <ImportedArticle14 />
                <ImportedArticle15 />
                <article className="item movies float-left relative" id="post-118703">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/power-rangers-s-p-d-2005">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/power-rangers-s-p-d-2005">Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Power Rangers SPD : When the Earth is threatened by the evil Troobian empire, the SPD (Space Patrol Delta) police force ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series" rel="tag">DC, Marvel or Other Superhero Movies &amp; TV Series</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/fantasy" rel="tag">Fantasy</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-116146">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"7 Dogs (2026) Dual Audio [Hindi (Clean) & Arabic] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [Dual Audio]</span>
                    </div>
                    <a href="/movie/7-dogs-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/7-dogs-2026">7 Dogs (2026) Dual Audio [Hindi (Clean) &amp; Arabic] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>May. 27, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>7 Dogs (2026) Dual Audio [Hindi (Clean) &amp; Arabic] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>123 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Interpol agent Khalid Al-Azzazi joins forces with Ghali Abu Dawood from the 7 Dogs crime syndicate to fight drug trafficking.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117709">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/phony-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/phony-2026">Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   After waking up from a freak car accident, Sonny discovers that his mother has been replaced by an impostor.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118697">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Trinity [2026] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/trinity-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/trinity-2026">Trinity [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Trinity [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A dedicated Naval Officer’s life takes an unexpected turn when her connection to the Secretary of Defense leads her into ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                        <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-31928">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Survival Island – Three (2005) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/survival-island-2005-480p-720p-x264">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/survival-island-2005-480p-720p-x264">Survival Island – Three (2005) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>May. 05, 2006</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Survival Island – Three (2005) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2006</span> <span>95 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Survival Island (2006) Survival Island (2005) A millionaire and his wife are shipwrecked after a yachting accident with their ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118660">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Day Zero (2022) Dual Audio [Hindi ORG & German] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/day-zero-2022-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/day-zero-2022-web-dl-480p-720p-1080p-gdrive">Day Zero (2022) Dual Audio [Hindi ORG &amp; German] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jul. 03, 2022</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Day Zero (2022) Dual Audio [Hindi ORG &amp; German] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2022</span> <span>82 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A former elite soldier is released from jail only to discover that the outside world has been taken over by a dangerous virus. ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118666">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Glass Coffin (2016) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-glass-coffin-2016-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-glass-coffin-2016-web-dl-480p-720p-1080p-gdrive">The Glass Coffin (2016) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 30, 2016</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Glass Coffin (2016) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2016</span> <span>75 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A famous actress is trapped by an unknown captor in the limo sent to take her to the gala at which she will collect a lifetime ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118634">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"WWE Survivor Series: WarGames 2026 (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/wwe-survivor-series-wargames-2026-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/wwe-survivor-series-wargames-2026-2026">WWE Survivor Series: WarGames 2026 (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 28, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>WWE Survivor Series: WarGames 2026 (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>263 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   WWE Survivor Series WarGames 2026 (2026) The 2026 Survivor Series: WarGames was a professional wrestling premium live event ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/sports" rel="tag">Sports</a>
                        <a href="/genre/sports-related-movies" rel="tag">Sports Related Movies</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117926">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Sense and Sensibility (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive | ESub"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/sense-and-sensibility-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/sense-and-sensibility-2026-web-dl-480p-720p-1080p-gdrive">Sense and Sensibility (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</a>
                    </h3>
                    <span>Sep. 23, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Sense and Sensibility (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>132 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A charming, witty, and deeply relatable story of love and sisterhood.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/history" rel="tag">History</a>
                        <a href="#" rel="tag">Hollywood English</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="pagination float-left w-full">
                <span>Page 1 of 233</span>
                <span className="current">1</span>
                <a href="/genre/hollywood-english/page/2">2</a>
                <a href="/genre/hollywood-english/page/3">3</a>
                <a href="/genre/hollywood-english/page/4">4</a>
                <a href="/genre/hollywood-english/page/5">5</a>
                <a href="/genre/hollywood-english/page/6">6</a>
                <a className="arrow_pag" href="/genre/hollywood-english/page/2">
                  <i className="icon-caret-right" id="nextpagination" />
                </a>
              </div>
              <div className="resppages float-left w-full">
                <a href="/genre/hollywood-english/page/2">
                  <span className="icon-chevron-right" />
                </a>
              </div>
            </div>
            <div className="sidebar right scrolling float-right h-full overflow-hidden right-0 top-0">
              <div>
                <aside className="widget_text widget float-left w-full" id="custom_html-9">
                  <h2 className="widget-title block float-left overflow-hidden relative w-full">Contact or Report Us.</h2>
                  <div className="textwidget float-left w-full">
                    <p style={{ textAlign: "center" }}>
                      <a href="/contact-us">
                        <img className={"alignnone \x73ize-full wp-image-86358"} alt="" width="200" height="100" />
                      </a>
                    </p>
                  </div>
                </aside>
                <aside className="widget float-left w-full" id="dtw_content-6">
                  <h2 className="widget-title block float-left overflow-hidden relative w-full">Latest Updates</h2>
                  <div className="dtw_content">
                    <article className="w_item_b float-left h-[90px] relative w-full" id="post-118693">
                      <a href="/movie/dark-2017-hindi">
                        <div className="image h-[90px] left-0 overflow-hidden absolute top-0 w-[80px]">
                          <img alt={"Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | [Epi 1-10 Added]"} />
                        </div>
                        <div className="data float-left w-[calc(100%_-_80px)]">
                          <h3>Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</h3>
                          <span className="wextra float-left w-full">
                            <b><i className="icon-star2" /> 8.7</b>
                          </span>
                        </div>
                      </a>
                    </article>
                    <article className="w_item_b float-left h-[90px] relative w-full" id="post-118847">
                      <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">
                        <div className="image h-[90px] left-0 overflow-hidden absolute top-0 w-[80px]">
                          <img alt={"I Really Love My Husband (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                        </div>
                        <div className="data float-left w-[calc(100%_-_80px)]">
                          <h3>I Really Love My Husband (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
                          <span className="wdate float-left w-full">2025</span>
                          <span className="wextra float-left w-full">
                            <b><i className="icon-star2" /> 0</b>
                          </span>
                        </div>
                      </a>
                    </article>
                    <article className="w_item_b float-left h-[90px] relative w-full" id="post-118840">
                      <a href="/movie/bouma-2026">
                        <div className="image h-[90px] left-0 overflow-hidden absolute top-0 w-[80px]">
                          <img alt={"Bouma (2026) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
                        </div>
                        <div className="data float-left w-[calc(100%_-_80px)]">
                          <h3>Bouma (2026) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
                          <span className="wdate float-left w-full">2026</span>
                          <span className="wextra float-left w-full">
                            <b><i className="icon-star2" /> 8.4</b>
                          </span>
                        </div>
                      </a>
                    </article>
                    <article className="w_item_b float-left h-[90px] relative w-full" id="post-97961">
                      <a href="/movie/maxton-hall-the-world-between-us">
                        <div className="image h-[90px] left-0 overflow-hidden absolute top-0 w-[80px]">
                          <img alt={"Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG & German] WEB-DL 720p HEVC | [S01-2 Complete & S03 Epi 1-2 Added]"} />
                        </div>
                        <div className="data float-left w-[calc(100%_-_80px)]">
                          <h3>Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</h3>
                          <span className="wextra float-left w-full">
                            <b><i className="icon-star2" /> 8.1</b>
                          </span>
                        </div>
                      </a>
                    </article>
                    <article className="w_item_b float-left h-[90px] relative w-full" id="post-118824">
                      <a href="/movie/krishnamma-2024-web-dl-480p-720p-1080p-gdrive">
                        <div className="image h-[90px] left-0 overflow-hidden absolute top-0 w-[80px]">
                          <img alt={"Krishnamma (2024) Dual Audio [Hindi ORG & Telugu] WEB-DL 480p, 720p & 1080p | GDRive"} />
                        </div>
                        <div className="data float-left w-[calc(100%_-_80px)]">
                          <h3>Krishnamma (2024) Dual Audio [Hindi ORG &amp; Telugu] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
                          <span className="wdate float-left w-full">2024</span>
                          <span className="wextra float-left w-full">
                            <b><i className="icon-star2" /> 0</b>
                          </span>
                        </div>
                      </a>
                    </article>
                  </div>
                </aside>
                <aside className="widget_text widget float-left w-full" id="custom_html-2">
                  <h2 className="widget-title block float-left overflow-hidden relative w-full">Categories</h2>
                  <div className="textwidget float-left w-full">
                    <aside className="widget widget_text float-left w-full" id="text-2">
                      <div className="textwidget float-left w-full">
                        <aside className="widget float-left w-full" id="categories-2">
                          <ul>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/anime">Anime</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/4k-ultra-hd-2160p">4K ULTRA-HD 2160p</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/bluray-new-released-slide-of-homepage">2K 1080p Full HD</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/sports-related-movies">Sports Related Movies </a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/bollywood-hindi">Bollywood Hindi Movies</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="#">English (Hollywood)</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/tamil">Tamil</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/telugu">Telugu</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/malayalam">Malayalam</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/kannada">Kannada</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/korean">Korean</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/turkish">Turkish</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/spanish">Spanish</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/dual-audio">Dual Audio</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/hevc-collection">HEVC Collection</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/tv-web-series">TV &amp; Web Series</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/pakistani-movies">Pakistani Movies</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/tv-show">TV Show</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="/genre/others">Foreign Movies OR Other Industry (Mixed)</a>
                            </li>
                          </ul>
                        </aside>
                      </div>
                    </aside>
                    <aside className="widget_text widget float-left w-full" id="custom_html-5">
                      <div className="textwidget float-left w-full" />
                    </aside>
                  </div>
                </aside>
                <aside className="widget float-left w-full" id="ai_widget-20">
                  <div style={{ margin: "8px 0px", clear: "both" }} />
                </aside>
              </div>
            </div>
          </div>
        </div>
        <footer className="main float-left w-full">
          <div className="fbox">
            <div className="fcmpbox [box-shadow:rgba(0,0,0,0.7)_0px_10px_25px_-7px] float-left w-full">
              <div className="copy float-left"><p><strong>Contact or Report Anything Here </strong><strong><span style={{ color: "rgb(255, 0, 0)" }}>Email : contact@fojik.site</span></strong></p><br /> <a href="/">Fojik.site</a> does not rip or host any files on it’s servers. All files or contents hosted on third party websites. Fojik.site doesn't accept the responsibility for contents hosted on third party websites. Also Freefunz.site doesn't RIP/Pirate any file. We just collect links from other websites. Nothing Else. Made with ❤️ in Nepal.</div>
              <span className={"\x74op-page float-right"}>
                <a id="top-page">
                  <i className="icon-angle-up" />
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
      <img style={{ position: "absolute", zIndex: "-100", top: "-1000px", left: "-1000px", visibility: "hidden" }} id="ai-adb-di" src="/site-assets/846cd99a0a5f6cf8.png" />
      <div style={{ position: "absolute", zIndex: "-10", height: "1px", width: "1px", top: "-100px", left: "-100px" }} id="banner-advert-container" />
      <div id="oscuridad" />
      <div style={{ display: "none" }} id="dqwpediwqswqma" />
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="main [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left h-[70px] fixed w-full z-104" style={{ opacity: "1" }} id="header">
      <div className="hbox h-[70px] relative">
        <div className="logo float-left text-center">
          <a href="/">
            <img alt="MLWBD.COM" />
          </a>
        </div>
        <div className="head-main-nav float-left">
          <div>
            <ul className="main-header float-left" id="main_header">
              <li className="genres menu-item-has-children" id="menu-item-50">
                <a href="#">Movies</a>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[500px] absolute top-[70px]">
                  <li className="w-[calc(33.3333%)]" id="menu-item-65582">
                    <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-75498">
                    <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-52">
                    <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                  </li>
                  <li className="current-menu-item w-[calc(33.3333%)]" id="menu-item-56">
                    <a aria-current="page" href="#">English (Hollywood)</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-62">
                    <a href="/genre/tamil">Tamil</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-63">
                    <a href="/genre/telugu">Telugu</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-61">
                    <a href="/genre/malayalam">Malayalam</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-58">
                    <a href="/genre/kannada">Kannada</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-60">
                    <a href="/genre/korean">Korean</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-57">
                    <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-65">
                    <a href="/genre/turkish">Turkish</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-64">
                    <a href="/genre/spanish">Spanish</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-53">
                    <a href="/genre/dual-audio">Dual Audio</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-55">
                    <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-54">
                    <a href="/genre/hevc-collection">HEVC Collection</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-66">
                    <a href="/genre/tv-web-series">Tv &amp; Web Series</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-110925">
                    <a href="/genre/pakistani-movies">Pakistani Movies</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-44942">
                    <a href="/genre/tv-show">TV Show</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-67">
                    <a href="/genre/others">Others</a>
                  </li>
                </ul>
              </li>
              <li className="genres menu-item-has-children" id="menu-item-34">
                <a href="#">Genres</a>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[500px] absolute top-[70px]">
                  <li className="w-[calc(33.3333%)]" id="menu-item-65655">
                    <a href="/genre/anime">Anime</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-58143">
                    <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-35">
                    <a href="/genre/action">Action</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-36">
                    <a href="/genre/adventure">Adventure</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-62148">
                    <a href="/genre/biographical">Biography</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-37">
                    <a href="/genre/comedy">Comedy</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-38">
                    <a href="/genre/crime">Crime</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-65310">
                    <a href="/genre/documentary">Documentary</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-39">
                    <a href="/genre/drama">Drama</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-40">
                    <a href="/genre/fantasy">Fantasy</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-41">
                    <a href="/genre/horror">Horror</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-42">
                    <a href="/genre/mystery">Mystery</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-48">
                    <a href="/genre/psychological">Psychological</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-43">
                    <a href="/genre/romance">Romance</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-44">
                    <a href="/genre/sci-fi">Sci-Fi</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-45">
                    <a href="/genre/thriller">Thriller</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-46">
                    <a href="/genre/sports">Sports</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-47">
                    <a href="/genre/war">War</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-80238">
                    <a href="/genre/western">Western</a>
                  </li>
                </ul>
              </li>
              <li className="menu-item-has-children" id="menu-item-70169">
                <a href="#">Special Categories</a>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[200px] absolute top-[70px]">
                  <li className="w-full" id="menu-item-66478">
                    <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                  </li>
                  <li className="w-full" id="menu-item-71378">
                    <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                  </li>
                  <li className="w-full" id="menu-item-71377">
                    <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                  </li>
                </ul>
              </li>
              <li id="menu-item-114361">
                <a href="https://mlwbd.love/">Fojik</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="headitems float-right relative w-[340px]">
          <div className="search float-left w-full" id="advc-menu">
            <form method="get" id="searchform">
              <input type="text" placeholder="Search..." name="s" id="s" defaultValue="" autoComplete="off" />
              <button className={"search-button cursor-pointer absolute right-0 top-0 [&:focus]:outline-none!"} type="submit">
                <span className="icon-search2" />
              </button>
            </form>
          </div>
        </div>
        <div className="live-search float-left absolute right-0 top-[70px] w-[340px]" />
      </div>
    </header>
  );
}

function ImportedArticle() {
  return (
    <article className="item movies float-left relative" id="post-118693">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | [Epi 1-10 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/dark-2017-hindi">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/dark-2017-hindi">Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>212 views</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/psychological" rel="tag">Psychological/Neo-Noir</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle2() {
  return (
    <article className="item movies float-left relative" id="post-118847">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"I Really Love My Husband (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">I Really Love My Husband (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Sep. 26, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>I Really Love My Husband (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2025</span> <span>79 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   When a woman grows disillusioned with her golden-boy husband during their tropical honeymoon, she recruits an enigmatic expat ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/romance" rel="tag">Romance</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="item movies float-left relative" id="post-97961">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG & German] WEB-DL 720p HEVC | [S01-2 Complete & S03 Epi 1-2 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/maxton-hall-the-world-between-us">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/maxton-hall-the-world-between-us">Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 8.1</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Maxton Hall The World Between Us : Quick-witted scholarship student Ruby unwittingly witnesses a secret at Maxton Hall. ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="item movies float-left relative" id="post-118804">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"How to Rob a Bank (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/how-to-rob-a-bank-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/how-to-rob-a-bank-2026">How to Rob a Bank (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Nov. 10, 2026</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>How to Rob a Bank (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>122 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A crew of social media-savvy bank robbers broadcasts their daring heists, unaware that their growing viral fame has put them ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="item movies float-left relative" id="post-118110">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/psyren-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/psyren-2026">Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 8.1</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Ageha Yoshina picks up a mysterious “red phone card” left behind in a public telephone booth. A few days later, ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/animation" rel="tag">Animation</a>
            <a href="/genre/anime" rel="tag">Anime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle6() {
  return (
    <article className="item movies float-left relative" id="post-117611">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Clayface (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/clayface-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/clayface-2026">Clayface (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 19, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Clayface (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2026</span> <span>109 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Matt Hagen’s meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series" rel="tag">DC, Marvel or Other Superhero Movies &amp; TV Series</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle7() {
  return (
    <article className="item movies float-left relative" id="post-105954">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [S01 Complete & S02 Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.3</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/dexter-resurrection">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/dexter-resurrection">Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [S01 Complete &amp; S02 Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [S01 Complete &amp; S02 Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 9.3</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dexter Resurrection : Dexter Morgan awakens from a coma and sets out for New York City, determined to find Harrison and make ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle8() {
  return (
    <article className="item movies float-left relative" id="post-118785">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/power-rangers-dinothunder-2004">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/power-rangers-dinothunder-2004">Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left w-full" />
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Power Rangers Dino Thunder : A team of unlikely personalities join forces to help save the Earth from the scheming Mesogog, a ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series" rel="tag">DC, Marvel or Other Superhero Movies &amp; TV Series</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle9() {
  return (
    <article className="item movies float-left relative" id="post-118765">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"The Gallerist (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-gallerist-2026-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-gallerist-2026-web-dl-480p-720p-1080p-gdrive">The Gallerist (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 04, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>The Gallerist (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>94 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Desperate to save her career, an opportunistic gallerist passes off a corpse as art at Art Basel Miami, drawing the attention ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle10() {
  return (
    <article className="item movies float-left relative" id="post-95023">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p & 1080p HEVC | [S01-2 Complete & S03 Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/percy-jackson-and-the-olympians">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/percy-jackson-and-the-olympians">Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p &amp; 1080p HEVC | [S01-2 Complete &amp; S03 Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p &amp; 1080p HEVC | [S01-2 Complete &amp; S03 Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 8.6</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Percy Jackson &amp; the Olympians : Demigod Percy Jackson leads a quest across America to prevent a war among the Olympian gods.</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
            <a href="/genre/war" rel="tag">War</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle11() {
  return (
    <article className="item movies float-left relative" id="post-82177">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG & ENG] WEB-DL 480p & 720p | [Complete]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-devils-hour">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-devils-hour">The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p &amp; 720p | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p &amp; 720p | [Complete]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 8.4</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The Devils Hour : A woman who wakes up every night at exactly 3.33AM, in the middle of the so-called devil’s hour ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle12() {
  return (
    <article className="item movies float-left relative" id="post-118722">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"My Crazy Feminist Girlfriend (2026) Dual/Multi Audio [Hindi ORG, ENG & JAP] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/my-crazy-feminist-girlfriend-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/my-crazy-feminist-girlfriend-2026">My Crazy Feminist Girlfriend (2026) Dual/Multi Audio [Hindi ORG, ENG &amp; JAP] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 03, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>My Crazy Feminist Girlfriend (2026) Dual/Multi Audio [Hindi ORG, ENG &amp; JAP] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full">
          <span>2026</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   After seven years, his ex returns as an unapologetic feminist, clashing head-on without compromising “love” nor ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
            <a href="/genre/romance" rel="tag">Romance</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle13() {
  return (
    <article className="item movies float-left relative" id="post-118164">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Dragon Ball Super: Beerus [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Epi 1-4 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/dragon-ball-super-beerus-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/dragon-ball-super-beerus-2026">Dragon Ball Super: Beerus [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-4 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Dragon Ball Super: Beerus [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-4 Added]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 9.2</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dragon Ball Super Beerus : Years after defeating Majin Buu, Earth enjoys peace. Beerus, God of Destruction, wakes from ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/animation" rel="tag">Animation</a>
            <a href="/genre/anime" rel="tag">Anime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle14() {
  return (
    <article className="item movies float-left relative" id="post-46969">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"1917 (2019) Dual Audio [Hindi HQ Dub & ENG] BluRay 480p, 720p & 1080p | GDrive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/1917-2019-480p-720p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/1917-2019-480p-720p-gdrive">1917 (2019) Dual Audio [Hindi HQ Dub &amp; ENG] BluRay 480p, 720p &amp; 1080p | GDrive</a>
        </h3>
        <span>Dec. 25, 2019</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>1917 (2019) Dual Audio [Hindi HQ Dub &amp; ENG] BluRay 480p, 720p &amp; 1080p | GDrive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.6</span> <span>2019</span> <span>119 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots     1917 2019 : At the height of the First World War, two young British soldiers, Schofield and Blake are given a seemingly ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/history" rel="tag">History</a>
            <a href="#" rel="tag">Hollywood English</a>
            <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
            <a href="/genre/war" rel="tag">War</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle15() {
  return (
    <article className="item movies float-left relative" id="post-118706">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"The Man with the Bag (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-man-with-the-bag-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-man-with-the-bag-2026">The Man with the Bag (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 02, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>The Man with the Bag (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>113 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   After Santa’s magic bag is stolen, he turns to his naughty list to find Vance, a thief, to help him get it back. Along with ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Hollywood English</a>
          </div>
        </div>
      </div>
    </article>
  );
}

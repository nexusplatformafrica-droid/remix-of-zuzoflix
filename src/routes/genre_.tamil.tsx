import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/genre.tamil.css?raw";

export const Route = createFileRoute("/genre_/tamil")({
  head: () => ({ meta: [{ title: "Tamil Archives | MLWBD.COM" }] }),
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
                      <li className="w-1/2">
                        <a href="/genre/hollywood-english">English (Hollywood)</a>
                      </li>
                      <li className="current-menu-item w-1/2">
                        <a aria-current="page" href="#">Tamil</a>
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
                <h1>Tamil</h1>
              </header>
              <div className="desc_category float-left w-full" />
              <div className="items float-left w-full">
                <ImportedArticle />
                <ImportedArticle2 />
                <ImportedArticle3 />
                <ImportedArticle4 />
                <ImportedArticle5 />
                <ImportedArticle6 />
                <ImportedArticle7 />
                <ImportedArticle8 />
                <ImportedArticle9 />
                <ImportedArticle10 />
                <ImportedArticle11 />
                <ImportedArticle12 />
                <ImportedArticle13 />
                <ImportedArticle14 />
                <ImportedArticle15 />
                <article className="item movies float-left relative" id="post-117960">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Nooru Kodi Vaanavil (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/nooru-kodi-vaanavil-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/nooru-kodi-vaanavil-2026-web-dl-480p-720p-1080p-gdrive">Nooru Kodi Vaanavil (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 06, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Nooru Kodi Vaanavil (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>63 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Vino and Fenny’s lives intertwine in a poignant tale of love, hope, and heartbreak.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117972">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Meesaya Murukku 2 (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/meesaya-murukku-2-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/meesaya-murukku-2-2026-web-dl-480p-720p-1080p-gdrive">Meesaya Murukku 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 25, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Meesaya Murukku 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>138 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   After facing rejection in love and getting into a fight, Jeeva learns about his father Siva’s struggles and sacrifices. ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-93462">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Kick (2023) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/kick-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/kick-2023">Kick (2023) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 01, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Kick (2023) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2023</span> <span>121 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A young advertisement director, who conducts business with models and entertainers, suddenly has the chance to take over the ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117849">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Cold Call (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.8</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/cold-call-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/cold-call-2026-web-dl-480p-720p-1080p-gdrive">Cold Call (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 25, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Cold Call (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.8</span> <span>2026</span> <span>131 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In the winter of 2023, the Media is buzz with the kidnapping case of a 13-year-old boy. The Investigators find that a group of ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117846">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Love Always [2026] : Season 1 Dual Audio [Hindi ORG & Tamil] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/love-always-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/love-always-2026">Love Always [2026] : Season 1 Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Love Always [2026] : Season 1 Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   An old couple and a young couple experience a body swap caused by dark magic, resulting in a series of comedic encounters.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117782">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Sigma (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/sigma-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/sigma-2026">Sigma (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 02, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Sigma (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>145 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A daring treasure hunter throws caution to the wind, outwitting deadly traps and treacherous allies with sheer nerve and cunning.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117756">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Immortal (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/immortal-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/immortal-2026">Immortal (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 04, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Immortal (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2026</span> <span>131 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   An unsuspecting man finds himself at the center of a series of mysterious deaths, forcing him to confront a truth that could ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/fantasy" rel="tag">Fantasy</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117745">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Baththa (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/baththa-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/baththa-2026-web-dl-480p-720p-1080p-gdrive">Baththa (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 01, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Baththa (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9</span> <span>2026</span> <span>159 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In 1986 Madras, a timid eight-year-old boy accidentally traps a feared gangster inside a deserted school toilet. As the ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117556">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Hitler (2024) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/hitler-2024-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hitler-2024-web-dl-480p-720p-1080p-gdrive">Hitler (2024) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 27, 2024</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Hitler (2024) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2024</span> <span>128 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A man and his new love are caught in the middle of a dangerous conflict between a tough detective and a tyrannical politician.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117543">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dorothy (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/dorothy-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dorothy-2026">Dorothy (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 25, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dorothy (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.3</span> <span>2026</span> <span>146 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Set in a world shaped by caste, violence, and toxic masculinity, two childhood friends grow up inseparable in rural Tamil ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117455">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Clap (2022) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/clap-2022">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/clap-2022">Clap (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Mar. 11, 2022</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Clap (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2022</span> <span>129 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Vishnu, a fast athlete runner, has multiple medals on his wall from state championships, he strives to win gold at the ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117462">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Pattas (2020) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/pattas-2020">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pattas-2020">Pattas (2020) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jan. 14, 2020</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Pattas (2020) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2020</span> <span>142 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A petty thief learns about his father’s illustrious legacy and decides to attack the man who murdered him in order to ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-115706">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"DC (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/dc-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dc-2026">DC (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Aug. 07, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>DC (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.4</span> <span>2026</span> <span>141 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   DC The Bloody Valentine : Rebel Devadas joins forces with Chandra in a dangerous world where passion and peril collide. Their ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117369">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Enna Vilai (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/enna-vilai-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/enna-vilai-2026">Enna Vilai (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 17, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Enna Vilai (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.3</span> <span>2026</span> <span>141 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A humble fisherman from Rameswaram lives a quiet life with his family until he finds a gold pendant washed ashore. What ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="#" rel="tag">Tamil</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117375">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Charukesi (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/charukesi-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/charukesi-2026-web-dl-480p-720p-1080p-gdrive">Charukesi (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jun. 12, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Charukesi (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>129 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A Carnatic musician with Alzheimer’s grapples with his prodigal son’s lifestyle choices, exploring the ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/music" rel="tag">Music</a>
                        <a href="#" rel="tag">Tamil</a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="pagination float-left w-full">
                <span>Page 1 of 28</span>
                <span className="current">1</span>
                <a href="/genre/tamil/page/2">2</a>
                <a href="/genre/tamil/page/3">3</a>
                <a href="/genre/tamil/page/4">4</a>
                <a href="/genre/tamil/page/5">5</a>
                <a href="/genre/tamil/page/6">6</a>
                <a className="arrow_pag" href="/genre/tamil/page/2">
                  <i className="icon-caret-right" id="nextpagination" />
                </a>
              </div>
              <div className="resppages float-left w-full">
                <a href="/genre/tamil/page/2">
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
                              <a href="/genre/hollywood-english">English (Hollywood)</a>
                            </li>
                            <li className="overflow-hidden text-ellipsis whitespace-nowrap w-full">
                              <a href="#">Tamil</a>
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
                  <li className="w-[calc(33.3333%)]" id="menu-item-56">
                    <a href="/genre/hollywood-english">English (Hollywood)</a>
                  </li>
                  <li className="current-menu-item w-[calc(33.3333%)]" id="menu-item-62">
                    <a aria-current="page" href="#">Tamil</a>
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
    <article className="item movies float-left relative" id="post-118033">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Scene (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/scene-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/scene-2026">Scene (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Nov. 05, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Scene (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.3</span> <span>2026</span> <span>149 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Inbaraj, a police officer, is forced to reopen a case he left unfinished years ago. This time, he must solve it with a chaotic ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle2() {
  return (
    <article className="item movies float-left relative" id="post-118073">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Mookuthi Amman 2 (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/mookuthi-amman-2-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/mookuthi-amman-2-2026">Mookuthi Amman 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Nov. 06, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Mookuthi Amman 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>144 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A queen sacrifices herself to protect her son, the prince, from invading enemies.Mookuthi Amman returns to protect the child ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="item movies float-left relative" id="post-118413">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"O.M: Operation Mole (2026) [Hindi ORG] V2 PRE-HD 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Hindi Dubbed</span>
        </div>
        <a href="/movie/o-m-operation-mole-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/o-m-operation-mole-2026">O.M: Operation Mole (2026) [Hindi ORG] V2 PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Nov. 19, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>O.M: Operation Mole (2026) [Hindi ORG] V2 PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2026</span> <span>178 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   O M OM O.M Operation Mole (2026) Set across the temple corridors of Tirupati and Tiruvannamalai, an elite undercover operative ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="item movies float-left relative" id="post-118677">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Oh My Ghost (2022) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/oh-my-ghost-2022-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/oh-my-ghost-2022-web-dl-480p-720p-1080p-gdrive">Oh My Ghost (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 30, 2022</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Oh My Ghost (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2022</span> <span>125 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   An aspiring adult filmmaker and his girlfriend explore a haunted bungalow located in a small village, not realising that he ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="item movies float-left relative" id="post-117357">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Jailer 2 (2026) Dual Audio [Hindi ORG & Tamil] Official WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG [4K]</span>
        </div>
        <a href="/movie/jailer-2-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/jailer-2-2026">Jailer 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] Official WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
        </h3>
        <span>Oct. 14, 2026</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Jailer 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] Official WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.5</span> <span>2026</span> <span>163 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   When a dangerous syndicate expands its reach to threaten his family’s peace, retired jailer Tiger Muthuvel Pandian goes ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle6() {
  return (
    <article className="item movies float-left relative" id="post-118338">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Anbil Avan (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.6</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/anbil-avan-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/anbil-avan-2026">Anbil Avan (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 02, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Anbil Avan (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.6</span> <span>2026</span> <span>158 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A married couple attempts to start a good life together, but unexpected trouble traps them in an unsettling situation that ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle7() {
  return (
    <article className="item movies float-left relative" id="post-118358">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Drones (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/drones-2026-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/drones-2026-web-dl-480p-720p-1080p-gdrive">Drones (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 16, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Drones (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2026</span> <span>152 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A sleepwalking student, a mysterious miniature artist, an ancient witch, a doll house of trapped souls, and a cop cursed by ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle8() {
  return (
    <article className="item movies float-left relative" id="post-118352">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Haiku (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/haiku-2026-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/haiku-2026-web-dl-480p-720p-1080p-gdrive">Haiku (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 23, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Haiku (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2026</span> <span>143 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A charismatic young man uses poetry to navigate the complex maze of modern romance to protect his fragile relationship. Later, ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle9() {
  return (
    <article className="item movies float-left relative" id="post-75047">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Skylab (2021) [Hindi ORG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 7.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Hindi Dub ORG</span>
        </div>
        <a href="/movie/skylab-2021">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/skylab-2021">Skylab (2021) [Hindi ORG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 04, 2021</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Skylab (2021) [Hindi ORG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 7.7</span> <span>2021</span> <span>148 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Skylab (2022) Gauri, Anand and Ramarao are some of the many inhabitants of an eccentric village -Banda Lingampally. When the ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/telugu" rel="tag">Telugu</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle10() {
  return (
    <article className="item movies float-left relative" id="post-118188">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Lenin Pandiyan (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/lenin-pandiyan-2026-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/lenin-pandiyan-2026-web-dl-480p-720p-1080p-gdrive">Lenin Pandiyan (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Sep. 25, 2026</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Lenin Pandiyan (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>131 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Set alongside on the riverbanks of Maanamadurai in the Sivagangai district, the premise is about a very gullible, innocent old ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle11() {
  return (
    <article className="item movies float-left relative" id="post-111972">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Parasakthi (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/parasakthi-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/parasakthi-2026">Parasakthi (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Jan. 09, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Parasakthi (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>163 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In a time of civil disobedience in the erstwhile Madras state, a ruthless intelligent officer turns up with a duty to track ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/history" rel="tag">History</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle12() {
  return (
    <article className="item movies float-left relative" id="post-118104">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Lucky Man (2023) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/lucky-man-2023-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/lucky-man-2023-web-dl-480p-720p-1080p-gdrive">Lucky Man (2023) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Sep. 01, 2023</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Lucky Man (2023) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2023</span> <span>134 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Murugan, a man labelled always as unlucky from his childhood gets a car as a prize from a ‘Lucky’ draw. His life ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle13() {
  return (
    <article className="item movies float-left relative" id="post-79649">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Viruman (2022) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/viruman-2022">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/viruman-2022">Viruman (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Aug. 12, 2022</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Viruman (2022) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2022</span> <span>151 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   An intrepid and good-hearted son fights to make his arrogant father pay the price for his sins, which includes his ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle14() {
  return (
    <article className="item movies float-left relative" id="post-118039">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"The Dark Heaven (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-dark-heaven-2026-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-dark-heaven-2026-web-dl-480p-720p-1080p-gdrive">The Dark Heaven (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Sep. 18, 2026</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>The Dark Heaven (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>147 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In the Hill Village of Mekkarai, Where It is Customary for Men to Die Every Seven Years During the Month of June, a Newly ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle15() {
  return (
    <article className="item movies float-left relative" id="post-118025">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Madraskaaran (2025) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/madraskaaran-2025-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/madraskaaran-2025-web-dl-480p-720p-1080p-gdrive">Madraskaaran (2025) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Jan. 10, 2025</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Madraskaaran (2025) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2025</span> <span>121 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Madraskaran (2025) A minor argument between two strangers escalates into a life-altering conflict, exploring how a seemingly ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Tamil</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

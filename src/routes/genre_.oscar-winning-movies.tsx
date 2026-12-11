import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/genre.oscar-winning-movies.css?raw";

export const Route = createFileRoute("/genre_/oscar-winning-movies")({
  head: () => ({ meta: [{ title: "Oscar Winning Movies Archives | MLWBD.COM" }] }),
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
                      <li className="current-menu-item w-1/2">
                        <a aria-current="page" href="#">Oscar Winning Movies</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                      </li>
                      <li className="w-1/2">
                        <a href="/genre/hollywood-english">English (Hollywood)</a>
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
                      <li className="current-menu-item w-1/2">
                        <a aria-current="page" href="#">Oscar Winning Movies</a>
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
                <h1>Oscar Winning Movies</h1>
              </header>
              <div className="desc_category float-left w-full" />
              <div className="items float-left w-full">
                <ImportedArticle />
                <ImportedArticle2 />
                <ImportedArticle3 />
                <ImportedArticle4 />
                <ImportedArticle5 />
                <article className="item movies float-left relative" id="post-110818">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Hamnet (2025) WEB-DL 480p, 720p & 1080p | GDRive | ESub"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/hamnet-2025">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hamnet-2025">Hamnet (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</a>
                    </h3>
                    <span>Nov. 26, 2025</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Hamnet (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.1</span> <span>2025</span> <span>126 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The powerful story of love and loss that inspired the creation of Shakespeare’s timeless masterpiece, Hamlet.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/history" rel="tag">History</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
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
                <ImportedArticle12 />
                <ImportedArticle13 />
                <article className="item movies float-left relative" id="post-112031">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Sentimental Value (2025) WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/sentimental-value-2025">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/sentimental-value-2025">Sentimental Value (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Aug. 20, 2025</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Sentimental Value (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.3</span> <span>2025</span> <span>133 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Sisters Nora and Agnes reunite with their estranged father, the charismatic Gustav, a once-renowned director who offers stage actress Nora a role ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-105512">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"KPop Demon Hunters (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 720p & 1080p HEVC | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.9</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/kpop-demon-hunters-2025-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/kpop-demon-hunters-2025-web-dl-480p-720p-1080p-gdrive">KPop Demon Hunters (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p &amp; 1080p HEVC | GDRive</a>
                    </h3>
                    <span>Jun. 20, 2025</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>KPop Demon Hunters (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p &amp; 1080p HEVC | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.9</span> <span>2025</span> <span>96 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   K-Pop: Demon Hunters (2025) KPop: Demon Hunters (2025) When K-pop superstars Rumi, Mira and Zoey aren’t selling out ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle14 />
                <ImportedArticle15 />
                <article className="item movies float-left relative" id="post-101180">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Substance (2024) WEB-DL 480p, 720p & 1080p | GDRive | ESub"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-substance-2024">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-substance-2024">The Substance (2024) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</a>
                    </h3>
                    <span>Sep. 07, 2024</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Substance (2024) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.3</span> <span>2024</span> <span>141 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A fading celebrity decides to use a black market drug, a cell-replicating substance that temporarily creates a younger, better ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-73249">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dune: Part One (2021) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG [4K]</span>
                    </div>
                    <a href="/movie/dune-2021">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dune-2021">Dune: Part One (2021) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                    </h3>
                    <span>Sep. 15, 2021</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dune: Part One (2021) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.6</span> <span>2021</span> <span>155 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dune Part One (2021) Dune (2021) Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/war" rel="tag">War</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-97219">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dune: Part Two (2024) Dual Audio [Hindi ORG & ENG] AMZN WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.8</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG [4K]</span>
                    </div>
                    <a href="/movie/dune-part-two-2024">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dune-part-two-2024">Dune: Part Two (2024) Dual Audio [Hindi ORG &amp; ENG] AMZN WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                    </h3>
                    <span>Feb. 27, 2024</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dune: Part Two (2024) Dual Audio [Hindi ORG &amp; ENG] AMZN WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.8</span> <span>2024</span> <span>167 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dune 2 (2024) Dune Part Two (2024) Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/fantasy" rel="tag">Fantasy</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/war" rel="tag">War</a>
                        <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-1078">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Interstellar (2014) Dual Audio [Hindi ORG & ENG] iMAX BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG [iMAX 4K]</span>
                    </div>
                    <a href="/movie/interstellar-2014-full-movie-online-download">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/interstellar-2014-full-movie-online-download">Interstellar (2014) Dual Audio [Hindi ORG &amp; ENG] iMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDrive</a>
                    </h3>
                    <span>Nov. 05, 2014</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Interstellar (2014) Dual Audio [Hindi ORG &amp; ENG] iMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDrive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2014</span> <span>169 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots     Interstellar chronicles the adventures of a group of explorers who make use of a newly discovered wormhole to surpass ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-4564">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Lion King (1994) Dual Audio [Hindi ORG & ENG] BluRay 480p, 720p & 1080p | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-lion-king-1994-full-movie-online-download">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-lion-king-1994-full-movie-online-download">The Lion King (1994) Dual Audio [Hindi ORG &amp; ENG] BluRay 480p, 720p &amp; 1080p | GDrive</a>
                    </h3>
                    <span>Jun. 23, 1994</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Lion King (1994) Dual Audio [Hindi ORG &amp; ENG] BluRay 480p, 720p &amp; 1080p | GDrive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.5</span> <span>1994</span> <span>89 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">A young lion cub named Simba can’t wait to be king. But his uncle craves the title for himself and will stop at nothing to get it.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/animation" rel="tag">Animation</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-12821">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Spirited Away (2001) Dual Audio [Hindi ORG & Japanese] BluRay 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/spirited-away-2001-full-movie-online-download">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/spirited-away-2001-full-movie-online-download">Spirited Away (2001) Dual Audio [Hindi ORG &amp; Japanese] BluRay 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jul. 20, 2001</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Spirited Away (2001) Dual Audio [Hindi ORG &amp; Japanese] BluRay 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.6</span> <span>2001</span> <span>125 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/animation" rel="tag">Animation</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/fantasy" rel="tag">Fantasy</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
                        <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-2759">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"King Kong (2005) Dual Audio [Hindi ORG & ENG] EXTENDED BluRay 480p, 720p & 1080p | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/king-kong-2005-full-movie-online-download">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/king-kong-2005-full-movie-online-download">King Kong (2005) Dual Audio [Hindi ORG &amp; ENG] EXTENDED BluRay 480p, 720p &amp; 1080p | GDrive</a>
                    </h3>
                    <span>Dec. 12, 2005</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>King Kong (2005) Dual Audio [Hindi ORG &amp; ENG] EXTENDED BluRay 480p, 720p &amp; 1080p | GDrive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2005</span> <span>187 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In 1933 New York, an overly ambitious movie producer coerces his cast and hired ship crew to travel to mysterious Skull ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-96665">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Anatomy of a Fall (2023) Dual Audio [Hindi ORG & French] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/anatomy-of-a-fall-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/anatomy-of-a-fall-2023">Anatomy of a Fall (2023) Dual Audio [Hindi ORG &amp; French] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Aug. 23, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Anatomy of a Fall (2023) Dual Audio [Hindi ORG &amp; French] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.3</span> <span>2023</span> <span>152 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A woman is suspected of her husband’s murder, and their blind son faces a moral dilemma as the sole witness.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/others" rel="tag">Foreign OR Others</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-91425">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Oppenheimer (2023) Dual Audio [Hindi ORG & ENG] IMAX BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG [iMAX 4K]</span>
                    </div>
                    <a href="/movie/oppenheimer-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/oppenheimer-2023">Oppenheimer (2023) Dual Audio [Hindi ORG &amp; ENG] IMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                    </h3>
                    <span>Jul. 19, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Oppenheimer (2023) Dual Audio [Hindi ORG &amp; ENG] IMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9</span> <span>2023</span> <span>181 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Open heimer (2023) Oppen heimer (2023) Openheimer (2023) The story of J. Robert Oppenheimer’s role in the development of the ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/history" rel="tag">History</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
                        <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-96671">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"American Fiction (2023) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 7.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/american-fiction-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/american-fiction-2023">American Fiction (2023) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 10, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>American Fiction (2023) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 7.6</span> <span>2023</span> <span>117 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">A novelist fed up with the establishment profiting from “Black” entertainment uses a pen name to write a book that propels him into ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-1406">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Dark Knight (2008) Dual Audio BluRay 480p, 720p, 1080p & 1440p [Hindi – English] | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.0</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-dark-knight-2008-full-movie-online-download">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-dark-knight-2008-full-movie-online-download">The Dark Knight (2008) Dual Audio BluRay 480p, 720p, 1080p &amp; 1440p [Hindi – English] | GDrive</a>
                    </h3>
                    <span>Jul. 16, 2008</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Dark Knight (2008) Dual Audio BluRay 480p, 720p, 1080p &amp; 1440p [Hindi – English] | GDrive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.0</span> <span>2008</span> <span>152 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">File ………..: .mkv Source ………: 2160p.BluRay.x264.8bit.SDR.DTS-HD.MA.5.1-SWTYBLZ Video ……….: ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series" rel="tag">DC, Marvel or Other Superhero Movies &amp; TV Series</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-37927">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Parasite (2019) Dual Audio [Hindi ORG & Korean] BluRay & WEB-DL 480p, 720p & 1080p | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/parasite-2019-480p-720p-x264">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/parasite-2019-480p-720p-x264">Parasite (2019) Dual Audio [Hindi ORG &amp; Korean] BluRay &amp; WEB-DL 480p, 720p &amp; 1080p | GDrive</a>
                    </h3>
                    <span>May. 30, 2019</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Parasite (2019) Dual Audio [Hindi ORG &amp; Korean] BluRay &amp; WEB-DL 480p, 720p &amp; 1080p | GDrive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.6</span> <span>2019</span> <span>133 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Parasyte (2019) All unemployed, Ki-taek’s family takes peculiar interest in the wealthy and glamorous Parks for their ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/korean" rel="tag">Korean</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/imdb-top-250-movies" rel="tag">IMDb Top 250 Movies</a>
                        <a href="#" rel="tag">Oscar Winning Movies</a>
                        <a href="/genre/psychological" rel="tag">Psychological/Neo-Noir</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="pagination float-left w-full">
                <span>Page 1 of 6</span>
                <span className="current">1</span>
                <a href="/genre/oscar-winning-movies/page/2">2</a>
                <a href="/genre/oscar-winning-movies/page/3">3</a>
                <a href="/genre/oscar-winning-movies/page/4">4</a>
                <a href="/genre/oscar-winning-movies/page/5">5</a>
                <a href="/genre/oscar-winning-movies/page/6">6</a>
              </div>
              <div className="resppages float-left w-full">
                <a href="/genre/oscar-winning-movies/page/2">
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
                              <a href="#">Oscar Winning Movies</a>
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
                  <li className="current-menu-item w-[calc(33.3333%)]" id="menu-item-75498">
                    <a aria-current="page" href="#">Oscar Winning Movies</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-52">
                    <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                  </li>
                  <li className="w-[calc(33.3333%)]" id="menu-item-56">
                    <a href="/genre/hollywood-english">English (Hollywood)</a>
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
                  <li className="current-menu-item w-full" id="menu-item-71378">
                    <a aria-current="page" href="#">Oscar Winning Movies</a>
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
    <article className="item movies float-left relative" id="post-106591">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Weapons (2025) Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/weapons-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/weapons-2025">Weapons (2025) Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | GDRive</a>
        </h3>
        <span>Aug. 04, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Weapons (2025) Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2025</span> <span>129 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle2() {
  return (
    <article className="item movies float-left relative" id="post-104258">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Sinners (2025) Dual Audio [Hindi HQ Dub & ENG ORG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/sinners-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/sinners-2025">Sinners (2025) Dual Audio [Hindi HQ Dub &amp; ENG ORG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Apr. 16, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Sinners (2025) Dual Audio [Hindi HQ Dub &amp; ENG ORG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2025</span> <span>138 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The Sinners (2025) Trying to leave their troubled lives behind, twin brothers return to their hometown to start again, only to ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="item movies float-left relative" id="post-109679">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Avatar: Fire and Ash (2025) IMAX Dual Audio [Hindi ORG & ENG] BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG [iMAX 4K]</span>
        </div>
        <a href="/movie/avatar-fire-and-ash-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/avatar-fire-and-ash-2025">Avatar: Fire and Ash (2025) IMAX Dual Audio [Hindi ORG &amp; ENG] BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
        </h3>
        <span>Dec. 17, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Avatar: Fire and Ash (2025) IMAX Dual Audio [Hindi ORG &amp; ENG] BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2025</span> <span>197 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Avatar Fire and Ash (2025) In the wake of the devastating war against the RDA and the loss of their eldest son, Jake Sully and ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/war" rel="tag">War</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="item movies float-left relative" id="post-110823">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"The Secret Agent (2025) Dual Audio [Hindi ORG & Portuguese] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-secret-agent-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-secret-agent-2025">The Secret Agent (2025) Dual Audio [Hindi ORG &amp; Portuguese] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Jul. 23, 2025</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>The Secret Agent (2025) Dual Audio [Hindi ORG &amp; Portuguese] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.1</span> <span>2025</span> <span>161 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Brazil, 1977. Marcelo, a technology expert in his early 40s, is on the run. Hoping to reunite with his son, he travels to ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="item movies float-left relative" id="post-47744">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Oscars – Annual Academy Awards Oscars [2020-2026] : English HDTV/WEB-DL 480p, 720p & 1080p | GDrive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.3</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">HDTVRip</span>
        </div>
        <a href="/movie/the-92nd-annual-academy-awards-oscars-2020-english-hdtv-480p-720p-x264-aac-1-3gb-full-show-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-92nd-annual-academy-awards-oscars-2020-english-hdtv-480p-720p-x264-aac-1-3gb-full-show-gdrive">Oscars – Annual Academy Awards Oscars [2020-2026] : English HDTV/WEB-DL 480p, 720p &amp; 1080p | GDrive</a>
        </h3>
        <span>Mar. 29, 2022</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Oscars – Annual Academy Awards Oscars [2020-2026] : English HDTV/WEB-DL 480p, 720p &amp; 1080p | GDrive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.3</span> <span>2022</span> <span>146 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The Academy Awards, better known as the Oscars, are awards for artistic and technical merit for the global film industry. The ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/documentary" rel="tag">Documentary</a>
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/tv-movie" rel="tag">TV Movie</a>
            <a href="/genre/tv-show" rel="tag">TV Show</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle6() {
  return (
    <article className="item movies float-left relative" id="post-83738">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Avatar: The Way of Water (2022) iMAX Dual Audio [Hindi ORG & ENG] WEB-DL 360p, 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG [iMAX 4K]</span>
        </div>
        <a href="/movie/avatar-the-way-of-water-2022">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/avatar-the-way-of-water-2022">Avatar: The Way of Water (2022) iMAX Dual Audio [Hindi ORG &amp; ENG] WEB-DL 360p, 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
        </h3>
        <span>Dec. 14, 2022</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Avatar: The Way of Water (2022) iMAX Dual Audio [Hindi ORG &amp; ENG] WEB-DL 360p, 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.1</span> <span>2022</span> <span>192 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Avatar (2022) Avatar The Way of Water (2022) Avatar 2 (2022) Set more than a decade after the events of the first film, learn ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/animation" rel="tag">Animation</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/war" rel="tag">War</a>
            <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle7() {
  return (
    <article className="item movies float-left relative" id="post-2807">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Avatar (2009) Dual Audio [Hindi ORG & ENG] EXTENDED IMAX BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDrive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG [iMAX 4K]</span>
        </div>
        <a href="/movie/avatar-2009-full-movie-online-download">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/avatar-2009-full-movie-online-download">Avatar (2009) Dual Audio [Hindi ORG &amp; ENG] EXTENDED IMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDrive</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Avatar (2009) Dual Audio [Hindi ORG &amp; ENG] EXTENDED IMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDrive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.1</span> <span>162 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sci-fi-fantasy" rel="tag">Sci-Fi &amp; Fantasy</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/war" rel="tag">War</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle8() {
  return (
    <article className="item movies float-left relative" id="post-108989">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Bugonia (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/bugonia-2025-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/bugonia-2025-web-dl-480p-720p-1080p-gdrive">Bugonia (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 23, 2025</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Bugonia (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2025</span> <span>119 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Two conspiracy obsessed young men kidnap the high-powered CEO of a major company, convinced that she is an alien intent on ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle9() {
  return (
    <article className="item movies float-left relative" id="post-108950">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Train Dreams (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/train-dreams-2025-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/train-dreams-2025-web-dl-480p-720p-1080p-gdrive">Train Dreams (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Nov. 05, 2025</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Train Dreams (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2025</span> <span>102 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A logger leads a life of quiet grace as he experiences love and loss during an era of monumental change in early 20th-century ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle10() {
  return (
    <article className="item movies float-left relative" id="post-108747">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"One Battle After Another (2025) WEB-DL 480p, 720p & 1080p | GDRive | ESub"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/one-battle-after-another-2025-web-dl-480p-720p-1080p-gdrive">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/one-battle-after-another-2025-web-dl-480p-720p-1080p-gdrive">One Battle After Another (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</a>
        </h3>
        <span>Sep. 23, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>One Battle After Another (2025) WEB-DL 480p, 720p &amp; 1080p | GDRive | ESub</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2025</span> <span>162 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Washed-up revolutionary Bob exists in a state of stoned paranoia, surviving off-grid with his spirited, self-reliant daughter, ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle11() {
  return (
    <article className="item movies float-left relative" id="post-108553">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Frankenstein (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/frankenstein-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/frankenstein-2025">Frankenstein (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 17, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Frankenstein (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.4</span> <span>2025</span> <span>150 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dr. Victor Frankenstein, a brilliant but egotistical scientist, brings a creature to life in a monstrous experiment that ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sci-fi" rel="tag">Science Fiction</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle12() {
  return (
    <article className="item movies float-left relative" id="post-106909">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"KPop Demon Hunters – Sing-Along (2025) Dual/Multi Audio [Hindi ORG, ENG & Korean] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/kpop-demon-hunters-2025-web-dl-480p-720p-1080p-gdrive-2">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/kpop-demon-hunters-2025-web-dl-480p-720p-1080p-gdrive-2">KPop Demon Hunters – Sing-Along (2025) Dual/Multi Audio [Hindi ORG, ENG &amp; Korean] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Jun. 20, 2025</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>KPop Demon Hunters – Sing-Along (2025) Dual/Multi Audio [Hindi ORG, ENG &amp; Korean] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.7</span> <span>2025</span> <span>96 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   KPop: Demon Hunters – Sing-Along (2025) When K-pop superstars Rumi, Mira and Zoey aren’t selling out stadiums, ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/animation" rel="tag">Animation</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/korean" rel="tag">Korean</a>
            <a href="/genre/music" rel="tag">Music</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle13() {
  return (
    <article className="item movies float-left relative" id="post-106804">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"F1: The Movie (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG [4K]</span>
        </div>
        <a href="/movie/f1-the-movie-2025">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/f1-the-movie-2025">F1: The Movie (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
        </h3>
        <span>Jun. 25, 2025</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>F1: The Movie (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2025</span> <span>156 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   F1 (2025) F1 The Movie (2025) Racing legend Sonny Hayes is coaxed out of retirement to lead a struggling Formula 1 team—and ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/sports" rel="tag">Sports</a>
            <a href="/genre/sports-related-movies" rel="tag">Sports Related Movies</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle14() {
  return (
    <article className="item movies float-left relative" id="post-103086">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Conclave (2024) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/conclave-2024">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/conclave-2024">Conclave (2024) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 25, 2024</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Conclave (2024) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.4</span> <span>2024</span> <span>120 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   After the unexpected death of the Pope, Cardinal Lawrence is tasked with managing the covert and ancient ritual of electing a ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle15() {
  return (
    <article className="item movies float-left relative" id="post-102624">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Anora (2024) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/anora-2024">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/anora-2024">Anora (2024) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 14, 2024</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Anora (2024) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.5</span> <span>2024</span> <span>139 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A young sex worker from Brooklyn gets her chance at a Cinderella story when she meets and impulsively marries the son of an ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="#" rel="tag">Oscar Winning Movies</a>
            <a href="/genre/romance" rel="tag">Romance</a>
          </div>
        </div>
      </div>
    </article>
  );
}

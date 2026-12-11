import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fojik.com | Fojik.site | Fojik Movie Download - এমএলডব্লিউবিডি | MLWBD.App | Download HEVC 480p 720p 1080p Dual Audio Hindi Dubbed Movies | Movie Lovers World | MLWBD.me | MLWBD.com | এমএলডব্লিউবিডি" }] }),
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
          <header className="responsive [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left">
            <div className="nav float-left">
              <a className="aresp nav-resp" />
            </div>
            <div className="search float-right">
              <a className="aresp search-resp" />
            </div>
            <div className="logo text-center">
              <a href="/">
                <img alt="MLWBD.COM" />
              </a>
            </div>
          </header>
          <div className="search_responsive float-left relative">
            <form className="form-resp-ab float-left relative [transition:top_0.4s_ease-in-out]" method="get" id="form-search-resp">
              <input type="text" placeholder="Search..." name="s" id="ms" defaultValue="" autoComplete="off" />
              <button className="search-button cursor-pointer absolute right-0 top-0" type="submit">
                <span className="icon-search3" />
              </button>
            </form>
            <div className="live-search float-left absolute top-[54px] z-104" />
          </div>
          <div className="menuresp hidden float-left relative" id="arch-menu">
            <div className="menu [box-shadow:rgba(0,0,0,0.52)_0px_10px_20px_-3px] left-0 absolute top-0 z-103">
              <div>
                <ul className="resp float-left" id="main_header">
                  <li className="genres menu-item-has-children">
                    <a href="#">Movies</a>
                    <ul className="sub-menu float-left">
                      <li>
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                      </li>
                      <li>
                        <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                      </li>
                      <li>
                        <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                      </li>
                      <li>
                        <a href="/genre/hollywood-english">English (Hollywood)</a>
                      </li>
                      <li>
                        <a href="/genre/tamil">Tamil</a>
                      </li>
                      <li>
                        <a href="/genre/telugu">Telugu</a>
                      </li>
                      <li>
                        <a href="/genre/malayalam">Malayalam</a>
                      </li>
                      <li>
                        <a href="/genre/kannada">Kannada</a>
                      </li>
                      <li>
                        <a href="/genre/korean">Korean</a>
                      </li>
                      <li>
                        <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                      </li>
                      <li>
                        <a href="/genre/turkish">Turkish</a>
                      </li>
                      <li>
                        <a href="/genre/spanish">Spanish</a>
                      </li>
                      <li>
                        <a href="/genre/dual-audio">Dual Audio</a>
                      </li>
                      <li>
                        <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                      </li>
                      <li>
                        <a href="/genre/hevc-collection">HEVC Collection</a>
                      </li>
                      <li>
                        <a href="/genre/tv-web-series">Tv &amp; Web Series</a>
                      </li>
                      <li>
                        <a href="/genre/pakistani-movies">Pakistani Movies</a>
                      </li>
                      <li>
                        <a href="/genre/tv-show">TV Show</a>
                      </li>
                      <li>
                        <a href="/genre/others">Others</a>
                      </li>
                    </ul>
                  </li>
                  <li className="genres menu-item-has-children">
                    <a href="#">Genres</a>
                    <ul className="sub-menu float-left">
                      <li>
                        <a href="/genre/anime">Anime</a>
                      </li>
                      <li>
                        <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                      </li>
                      <li>
                        <a href="/genre/action">Action</a>
                      </li>
                      <li>
                        <a href="/genre/adventure">Adventure</a>
                      </li>
                      <li>
                        <a href="/genre/biographical">Biography</a>
                      </li>
                      <li>
                        <a href="/genre/comedy">Comedy</a>
                      </li>
                      <li>
                        <a href="/genre/crime">Crime</a>
                      </li>
                      <li>
                        <a href="/genre/documentary">Documentary</a>
                      </li>
                      <li>
                        <a href="/genre/drama">Drama</a>
                      </li>
                      <li>
                        <a href="/genre/fantasy">Fantasy</a>
                      </li>
                      <li>
                        <a href="/genre/horror">Horror</a>
                      </li>
                      <li>
                        <a href="/genre/mystery">Mystery</a>
                      </li>
                      <li>
                        <a href="/genre/psychological">Psychological</a>
                      </li>
                      <li>
                        <a href="/genre/romance">Romance</a>
                      </li>
                      <li>
                        <a href="/genre/sci-fi">Sci-Fi</a>
                      </li>
                      <li>
                        <a href="/genre/thriller">Thriller</a>
                      </li>
                      <li>
                        <a href="/genre/sports">Sports</a>
                      </li>
                      <li>
                        <a href="/genre/war">War</a>
                      </li>
                      <li>
                        <a href="/genre/western">Western</a>
                      </li>
                    </ul>
                  </li>
                  <li className="menu-item-has-children">
                    <a href="#">Special Categories</a>
                    <ul className="sub-menu float-left">
                      <li>
                        <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                      </li>
                      <li>
                        <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                      </li>
                      <li>
                        <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a href="https://mlwbd.love/">Fojik</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div id="contenedor">
          <div className="letter_home float-left relative">
            <div className="fixresp [@media_only_screen_and_(max-width:768px)]:float-left [@media_only_screen_and_(max-width:768px)]:h-[56px] [@media_only_screen_and_(max-width:768px)]:overflow-x-scroll">
              <ul className="glossary float-left">
                <li>
                  <a className="float-left text-center">#</a>
                </li>
                <li>
                  <a className="float-left text-center">A</a>
                </li>
                <li>
                  <a className="float-left text-center">B</a>
                </li>
                <li>
                  <a className="float-left text-center">C</a>
                </li>
                <li>
                  <a className="float-left text-center">D</a>
                </li>
                <li>
                  <a className="float-left text-center">E</a>
                </li>
                <li>
                  <a className="float-left text-center">F</a>
                </li>
                <li>
                  <a className="float-left text-center">G</a>
                </li>
                <li>
                  <a className="float-left text-center">H</a>
                </li>
                <li>
                  <a className="float-left text-center">I</a>
                </li>
                <li>
                  <a className="float-left text-center">J</a>
                </li>
                <li>
                  <a className="float-left text-center">K</a>
                </li>
                <li>
                  <a className="float-left text-center">L</a>
                </li>
                <li>
                  <a className="float-left text-center">M</a>
                </li>
                <li>
                  <a className="float-left text-center">N</a>
                </li>
                <li>
                  <a className="float-left text-center">O</a>
                </li>
                <li>
                  <a className="float-left text-center">P</a>
                </li>
                <li>
                  <a className="float-left text-center">Q</a>
                </li>
                <li>
                  <a className="float-left text-center">R</a>
                </li>
                <li>
                  <a className="float-left text-center">S</a>
                </li>
                <li>
                  <a className="float-left text-center">T</a>
                </li>
                <li>
                  <a className="float-left text-center">U</a>
                </li>
                <li>
                  <a className="float-left text-center">V</a>
                </li>
                <li>
                  <a className="float-left text-center">W</a>
                </li>
                <li>
                  <a className="float-left text-center">X</a>
                </li>
                <li>
                  <a className="float-left text-center">Y</a>
                </li>
                <li>
                  <a className="float-left text-center">Z</a>
                </li>
              </ul>
            </div>
            <div className="items_glossary [box-shadow:rgba(0,0,0,0.3)_0px_20px_15px_-10px] hidden left-0 absolute top-[55px] z-3" />
          </div>
          <div className="module float-left min-h-[812px] relative">
            <div className="content right float-left">
              <div className="slider owl-carousel owl-theme float-left relative [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]" style={{ opacity: "1", display: "block" }} id="slider-movies-tvshows">
                <div className="owl-wrapper-outer overflow-hidden relative">
                  <div className="owl-wrapper relative [backface-visibility:hidden]" style={{ width: "4000px", left: "0px", display: "block", transition: "800ms", transform: "translate3d(-1200px, 0px, 0px)" }} data-site-import-responsive="89">
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "400px" }} data-site-import-responsive="90">
                      <article className="item float-left" id="post-62314">
                        <div className="image overflow-hidden relative">
                          <a href="/movie/santana-2020-480p-720p-gdrive">
                            <img src="/site-assets/8bd9932a53b95fe1.webp" alt={"Santana (2020) 480p & 720p | GDRive"} />
                          </a>
                          <a href="/movie/santana-2020-480p-720p-gdrive">
                            <div className="data bottom-0 float-left left-0 absolute">
                              <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">Santana (2020) 480p &amp; 720p | GDRive</h3>
                              <span>2020</span>
                            </div>
                          </a>
                          <span className="item_type bottom-0 absolute right-0">Movie</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "400px" }} data-site-import-responsive="100">
                      <article className="item float-left" id="post-67326">
                        <div className="image overflow-hidden relative">
                          <a href="/movie/trishna-2011-480p-720p-gdrive">
                            <img alt={"Trishna (2011) BluRay 480p & 720p | GDRive"} />
                          </a>
                          <a href="/movie/trishna-2011-480p-720p-gdrive">
                            <div className="data bottom-0 float-left left-0 absolute">
                              <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">Trishna (2011) BluRay 480p &amp; 720p | GDRive</h3>
                              <span>2011</span>
                            </div>
                          </a>
                          <span className="item_type bottom-0 absolute right-0">Movie</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "400px" }} data-site-import-responsive="110">
                      <article className="item float-left" id="post-52242">
                        <div className="image overflow-hidden relative">
                          <a href="/movie/madha-2020-480p-720p-gdrive">
                            <img src="/site-assets/b7af16d2cfc49c68.webp" alt={"Madha (2020) Telugu TRUE WEB-DL HEVC 200MB 480p & 720p | GDrive | Bangla Subtitle |"} />
                          </a>
                          <a href="/movie/madha-2020-480p-720p-gdrive">
                            <div className="data bottom-0 float-left left-0 absolute">
                              <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">Madha (2020) Telugu TRUE WEB-DL HEVC 200MB 480p &amp; 720p | GDrive | Bangla Subtitle |</h3>
                              <span>2020</span>
                            </div>
                          </a>
                          <span className="item_type bottom-0 absolute right-0">Movie</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "400px" }} data-site-import-responsive="120">
                      <article className="item float-left" id="post-63303">
                        <div className="image overflow-hidden relative">
                          <a href="/movie/ben-10-reboot">
                            <img alt="Ben 10 Reboot : Season 1 COMPLETE WEB-DL 1080p HEVC 100MB PER EP | GDRive | 1DRive | MEGA | Single Episodes" />
                          </a>
                          <a href="/movie/ben-10-reboot">
                            <div className="data bottom-0 float-left left-0 absolute">
                              <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">Ben 10 Reboot : Season 1 COMPLETE WEB-DL 1080p HEVC 100MB PER EP | GDRive | 1DRive | MEGA | Single Episodes</h3>
                              <span>Dec. 11, 2026</span>
                            </div>
                          </a>
                          <span className="item_type bottom-0 absolute right-0">Movie</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "400px" }} data-site-import-responsive="130">
                      <article className="item float-left" id="post-72391">
                        <div className="image overflow-hidden relative">
                          <a href="/movie/the-last-mercenary-2021">
                            <img src="/site-assets/4842f64085028957.webp" alt={"The Last Mercenary (2021) Dual Audio [Hindi & ENG] WEB-DL 480p, 720p & 1080p | GDrive"} />
                          </a>
                          <a href="/movie/the-last-mercenary-2021">
                            <div className="data bottom-0 float-left left-0 absolute">
                              <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">The Last Mercenary (2021) Dual Audio [Hindi &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDrive</h3>
                              <span>2021</span>
                            </div>
                          </a>
                          <span className="item_type bottom-0 absolute right-0">Movie</span>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
                <div className="owl-controls clickable text-center select-none [-webkit-tap-highlight-color:rgba(0,0,0,0)]">
                  <div>
                    <div className="owl-page inline-block [zoom:1]">
                      <span className="" />
                    </div>
                    <div className="owl-page inline-block [zoom:1]">
                      <span className="" />
                    </div>
                    <div className="owl-page active inline-block [zoom:1]">
                      <span className="" />
                    </div>
                  </div>
                </div>
              </div>
              <header>
                <h2>Featured</h2>
                <div className="nav_items_module float-right">
                  <a className="btn float-left">
                    <i className="icon-caret-left" />
                  </a>
                  <a className="btn float-left">
                    <i className="icon-caret-right" />
                  </a>
                </div>
              </header>
              <div className="load_modules float-left" style={{ display: "none" }} id="featload">Loading..</div>
              <div className="items featured owl-carousel owl-theme float-left relative" style={{ opacity: "1", display: "block" }} id="featured-titles">
                <div className="owl-wrapper-outer overflow-hidden relative">
                  <div className="owl-wrapper relative [backface-visibility:hidden]" style={{ width: "3200px", left: "0px", display: "block", transition: "800ms", transform: "translate3d(-160px, 0px, 0px)" }} data-site-import-responsive="157">
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="158">
                      <article className="item movies float-left relative" id="post-featured-51813">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p & 1080p | [Complete]"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.1</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</a>
                          </h3>
                          <span> </span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="173">
                      <article className="item movies float-left relative" id="post-featured-117357">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Jailer 2 (2026) Dual Audio [Hindi ORG & Tamil] Official WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/jailer-2-2026">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/jailer-2-2026">Jailer 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] Official WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                          </h3>
                          <span>2026</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="188">
                      <article className="item movies float-left relative" id="post-featured-115450">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Spider-Man: Brand New Day (2026) Dual Audio [Hindi ORG & ENG] IMAX WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.4</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/spider-man-brand-new-day-2026">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/spider-man-brand-new-day-2026">Spider-Man: Brand New Day (2026) Dual Audio [Hindi ORG &amp; ENG] IMAX WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                          </h3>
                          <span>2026</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="203">
                      <article className="item movies float-left relative" id="post-featured-115243">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"The Odyssey (2026) Dual Audio [Hindi ORG & ENG] IMAX BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.7</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/the-odyssey-2026">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/the-odyssey-2026">The Odyssey (2026) Dual Audio [Hindi ORG &amp; ENG] IMAX BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                          </h3>
                          <span>2026</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="218">
                      <article className="item movies float-left relative" id="post-featured-95068">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Godzilla Minus One (2023) Dual Audio [Hindi ORG & Japanese] BluRay 480p, 720p, 1080p & 4K UHD 2160p | GDRive | ESub"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/godzilla-minus-one-2023">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/godzilla-minus-one-2023">Godzilla Minus One (2023) Dual Audio [Hindi ORG &amp; Japanese] BluRay 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive | ESub</a>
                          </h3>
                          <span>2023</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="233">
                      <article className="item movies float-left relative" id="post-featured-2781">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Ohm Shanthi Oshaana (2014) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/ohm-shanthi-oshaana-2014-full-movie-online-download">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/ohm-shanthi-oshaana-2014-full-movie-online-download">Ohm Shanthi Oshaana (2014) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                          </h3>
                          <span>2014</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="248">
                      <article className="item movies float-left relative" id="post-featured-97842">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Madgaon Express (2024) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/madgaon-express-2024">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/madgaon-express-2024">Madgaon Express (2024) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                          </h3>
                          <span>2024</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="263">
                      <article className="item movies float-left relative" id="post-featured-72887">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"SR Kalyanamandapam (2021) Dual Audio [Hindi ORG & Telugu] WEB-DL 480p, 720p & 1080p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 0</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/sr-kalyanamandapam-2021">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/sr-kalyanamandapam-2021">SR Kalyanamandapam (2021) Dual Audio [Hindi ORG &amp; Telugu] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                          </h3>
                          <span>2021</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="278">
                      <article className="item movies float-left relative" id="post-featured-112884">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Bhooth Bangla (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 0</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/bhooth-bangla-2026">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/bhooth-bangla-2026">Bhooth Bangla (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                          </h3>
                          <span>2026</span>
                        </div>
                      </article>
                    </div>
                    <div className="owl-item float-left [backface-visibility:hidden]" style={{ width: "160px" }} data-site-import-responsive="293">
                      <article className="item movies float-left relative" id="post-featured-109264">
                        <div className="poster float-left h-full overflow-hidden relative">
                          <img alt={"Dhurandhar (2025) Hindi WEB-DL 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
                          <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                          <div className="featu left-0 absolute top-0">Feature</div>
                          <a href="/movie/dhurandhar-2025">
                            <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                          </a>
                        </div>
                        <div className="data dfeatur float-left relative [@media_only_screen_and_(max-width:768px)]:block">
                          <div className="mark left-0 absolute top-0">
                            <i className="icon-local_play" />
                          </div>
                          <h3>
                            <a href="/movie/dhurandhar-2025">Dhurandhar (2025) Hindi WEB-DL 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
                          </h3>
                          <span>2025</span>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
              <header>
                <h2>Latest Movies</h2>
                <span>
                  <a className="see-all" href="/movie">See all</a>
                </span>
              </header>
              <div className="load_modules float-left" style={{ display: "none" }} id="movload">Loading..</div>
              <div className="items float-left">
                <article className="item movies float-left relative" id="post-118693">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | [Epi 1-10 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/dark-2017-hindi">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dark-2017-hindi">Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118847">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"I Really Love My Husband (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">I Really Love My Husband (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 26, 2025</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118840">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Bouma (2026) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/bouma-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/bouma-2026">Bouma (2026) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 12, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-97961">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG & German] WEB-DL 720p HEVC | [S01-2 Complete & S03 Epi 1-2 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/maxton-hall-the-world-between-us">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/maxton-hall-the-world-between-us">Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118824">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Krishnamma (2024) Dual Audio [Hindi ORG & Telugu] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/krishnamma-2024-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/krishnamma-2024-web-dl-480p-720p-1080p-gdrive">Krishnamma (2024) Dual Audio [Hindi ORG &amp; Telugu] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>May. 10, 2024</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118772">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Substitute [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-6 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-substitute-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-substitute-2026">The Substitute [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-6 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118831">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Hua Mulan (2020) Dual Audio [Hindi ORG & Chinese] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/hua-mulan-2020-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hua-mulan-2020-web-dl-480p-720p-1080p-gdrive">Hua Mulan (2020) Dual Audio [Hindi ORG &amp; Chinese] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 09, 2020</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118837">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="You Are My Lover Friend [2024] : Season 1 [Hindi ORG] WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Hindi Dub ORG</span>
                    </div>
                    <a href="/movie/you-are-my-lover-friend-2024">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/you-are-my-lover-friend-2024">You Are My Lover Friend [2024] : Season 1 [Hindi ORG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118817">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Klara and the Sun (2026) WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/klara-and-the-sun-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/klara-and-the-sun-2026-web-dl-480p-720p-1080p-gdrive">Klara and the Sun (2026) WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 21, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118810">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Sahan (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 5.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/sahan-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/sahan-2026">Sahan (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>May. 20, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118804">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"How to Rob a Bank (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/how-to-rob-a-bank-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/how-to-rob-a-bank-2026">How to Rob a Bank (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 10, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118791">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Maatrubhumi: May War Rest in Peace (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/maatrubhumi">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/maatrubhumi">Maatrubhumi: May War Rest in Peace (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118110">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/psyren-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/psyren-2026">Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118033">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Scene (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/scene-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/scene-2026">Scene (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 05, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-51813">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p & 1080p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118562">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete & S02 1-5 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-institute">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-institute">The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete &amp; S02 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118801">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Sacred Jewel [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-2 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-sacred-jewel-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-sacred-jewel-2026">The Sacred Jewel [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-2 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117611">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Clayface (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/clayface-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/clayface-2026">Clayface (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 19, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118798">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Vivant [2023] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/vivant-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/vivant-2023">Vivant [2023] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-97106">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete & S05 Epi 1-11 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-great-indian-kapil-show">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-great-indian-kapil-show">The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete &amp; S05 Epi 1-11 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-105954">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [S01 Complete & S02 Epi 1-6 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.3</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/dexter-resurrection">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dexter-resurrection">Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [S01 Complete &amp; S02 Epi 1-6 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118779">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Eetha (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/eetha-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/eetha-2026">Eetha (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118785">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/power-rangers-dinothunder-2004">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/power-rangers-dinothunder-2004">Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118765">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Gallerist (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-gallerist-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-gallerist-2026-web-dl-480p-720p-1080p-gdrive">The Gallerist (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118557">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Nine to Six [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-4 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/nine-to-six-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/nine-to-six-2026">Nine to Six [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-4 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-95023">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p & 1080p HEVC | [S01-2 Complete & S03 Epi 1-6 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/percy-jackson-and-the-olympians">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/percy-jackson-and-the-olympians">Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p &amp; 1080p HEVC | [S01-2 Complete &amp; S03 Epi 1-6 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117274">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Pradhama Drishtiya Kuttakkar (2026) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/pradhama-drishtiya-kuttakkar-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pradhama-drishtiya-kuttakkar-2026">Pradhama Drishtiya Kuttakkar (2026) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 11, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118776">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/o-saathi-re-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/o-saathi-re-2026">O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-82177">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG & ENG] WEB-DL 480p & 720p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-devils-hour">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-devils-hour">The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p &amp; 720p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118751">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Summer Holidays (2026) Dual Audio [Hindi ORG & Telugu] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/summer-holidays-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/summer-holidays-2026">Summer Holidays (2026) Dual Audio [Hindi ORG &amp; Telugu] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 06, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118745">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Dalimb (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/dalimb-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dalimb-2026">Dalimb (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118073">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Mookuthi Amman 2 (2026) Dual Audio [Hindi ORG & Tamil] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/mookuthi-amman-2-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/mookuthi-amman-2-2026">Mookuthi Amman 2 (2026) Dual Audio [Hindi ORG &amp; Tamil] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 06, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117452">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]" />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/tulsa-king-season-4">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/tulsa-king-season-4">Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118209">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/12-12-12">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/12-12-12">12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-87590">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete & S04 Epi 1-3 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/yellowjackets">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/yellowjackets">Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete &amp; S04 Epi 1-3 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118733">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Orijinal (2026) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/orijinal-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/orijinal-2026-web-dl-480p-720p-1080p-gdrive">Orijinal (2026) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Oct. 23, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118584">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Gunmaaster G9 (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/gunmaaster-g9-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/gunmaaster-g9-2026">Gunmaaster G9 (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 27, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-62338">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Hotel Del Luna [2019] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/hotel-del-luna-season-1">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hotel-del-luna-season-1">Hotel Del Luna [2019] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118727">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/pride-and-prejudice-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pride-and-prejudice-2026">Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118722">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"My Crazy Feminist Girlfriend (2026) Dual/Multi Audio [Hindi ORG, ENG & JAP] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/my-crazy-feminist-girlfriend-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/my-crazy-feminist-girlfriend-2026">My Crazy Feminist Girlfriend (2026) Dual/Multi Audio [Hindi ORG, ENG &amp; JAP] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 03, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118164">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Dragon Ball Super: Beerus [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Epi 1-4 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/dragon-ball-super-beerus-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dragon-ball-super-beerus-2026">Dragon Ball Super: Beerus [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-4 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118413">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"O.M: Operation Mole (2026) [Hindi ORG] V2 PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Hindi Dubbed</span>
                    </div>
                    <a href="/movie/o-m-operation-mole-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/o-m-operation-mole-2026">O.M: Operation Mole (2026) [Hindi ORG] V2 PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 19, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-46969">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"1917 (2019) Dual Audio [Hindi HQ Dub & ENG] BluRay 480p, 720p & 1080p | GDrive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/1917-2019-480p-720p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/1917-2019-480p-720p-gdrive">1917 (2019) Dual Audio [Hindi HQ Dub &amp; ENG] BluRay 480p, 720p &amp; 1080p | GDrive</a>
                    </h3>
                    <span>Dec. 25, 2019</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-116705">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Hope (2026) Dual Audio [Hindi ORG & Korean] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/hope-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hope-2026">Hope (2026) Dual Audio [Hindi ORG &amp; Korean] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jul. 15, 2026</span>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118706">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Man with the Bag (2026) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-man-with-the-bag-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-man-with-the-bag-2026">The Man with the Bag (2026) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 02, 2026</span>
                  </div>
                </article>
              </div>
              <header>
                <h2>TV &amp; WEB Series</h2>
                <span>
                  <a className="see-all" href="/genre/tv-web-series">See all</a>
                </span>
              </header>
              <div className="items float-left">
                <ImportedArticle />
                <ImportedArticle2 />
                <ImportedArticle3 />
                <ImportedArticle4 />
                <ImportedArticle5 />
                <article className="item movies float-left relative" id="post-51813">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p & 1080p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left">
                      <span className="imdb">IMDb: 9.1</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Panchayat : A comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/bollywood-hindi" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118562">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete & S02 1-5 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-institute">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-institute">The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete &amp; S02 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>The Institute : Season 1-2 WEB-DL 720p HEVC | ESub | [S01 Complete &amp; S02 1-5 Added]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   A teen genius wakes up in a strange place full of children who got there the same way he did, and who all, like him, possess ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle6 />
                <ImportedArticle7 />
                <article className="item movies float-left relative" id="post-97106">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete & S05 Epi 1-11 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-great-indian-kapil-show">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-great-indian-kapil-show">The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete &amp; S05 Epi 1-11 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete &amp; S05 Epi 1-11 Added]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Comedian Kapil Sharma hosts this laugh-out-loud variety talk show with celebrity guests, hilarious antics and his signature ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/bollywood-hindi" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-movie" rel="tag">TV Movie</a>
                        <a href="/genre/tv-show" rel="tag">TV Show</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle8 />
                <ImportedArticle9 />
                <article className="item movies float-left relative" id="post-118557">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Nine to Six [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-4 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/nine-to-six-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/nine-to-six-2026">Nine to Six [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-4 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Nine to Six [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-4 Added]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Kang Yi-ji, a driven senior manager at Chronic Motors who views love as a chemical impulse, finds her orderly life disrupted ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/korean" rel="tag">Korean</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle10 />
                <article className="item movies float-left relative" id="post-118776">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/o-saathi-re-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/o-saathi-re-2026">O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   A divorcing couple experiences a growth of affection as they navigate the complexities and imbalances within their relationship.</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/bollywood-hindi" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-82177">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG & ENG] WEB-DL 480p & 720p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/the-devils-hour">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-devils-hour">The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p &amp; 720p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>The Devil’s Hour : Season 1-3 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p &amp; 720p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left">
                      <span className="imdb">IMDb: 8.4</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   The Devils Hour : A woman who wakes up every night at exactly 3.33AM, in the middle of the so-called devil’s hour ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-117452">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]" />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/tulsa-king-season-4">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/tulsa-king-season-4">Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Tulsa King : Season 4 [ENG] WEB-DL 720p HEVC | ESub | [Epi 1-8 Added]</h4>
                    </div>
                    <div className="metadata float-left">
                      <span className="imdb">IMDb: 8.2</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Telsa King : Following his release from prison, mafia capo Dwight “The General” Manfredi is exiled to Tulsa, ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118209">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/12-12-12">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/12-12-12">12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>12 12 12 [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Epi 1-5 Added]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   121212 : Three intertwined timelines follow the planning and execution of a daring heist in Zurich and its aftermath as an FBI ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-87590">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete & S04 Epi 1-3 Added]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/yellowjackets">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/yellowjackets">Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete &amp; S04 Epi 1-3 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Yellowjackets : Season 1-4 WEB-DL 720p HEVC | [S01-3 Complete &amp; S04 Epi 1-3 Added]</h4>
                    </div>
                    <div className="metadata float-left">
                      <span className="imdb">IMDb: 8.2</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   A wildly talented high school girl soccer team becomes the (un)lucky survivors of a plane crash deep in the Canadian wilderness.</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle11 />
                <article className="item movies float-left relative" id="post-118727">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/pride-and-prejudice-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pride-and-prejudice-2026">Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Pride and Prejudice [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Pride &amp; Prejudice : Elizabeth Bennet and wealthy landowner Fitzwilliam Darcy navigate pride and prejudice as obstacles in ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle12 />
                <article className="item movies float-left relative" id="post-117709">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/phony-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/phony-2026">Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Phony [2026] : Season 1 WEB-DL 720p HEVC | ESub | [Complete]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   After waking up from a freak car accident, Sonny discovers that his mother has been replaced by an impostor.</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/mystery" rel="tag">Mystery</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118697">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt={"Trinity [2026] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">Dual Audio ORG</span>
                    </div>
                    <a href="/movie/trinity-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/trinity-2026">Trinity [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Trinity [2026] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   A dedicated Naval Officer’s life takes an unexpected turn when her connection to the Secretary of Defense leads her into ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
                        <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                        <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118684">
                  <div className="poster float-left h-full overflow-hidden relative">
                    <img alt="Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/lipistic-part-1-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none z-1" />
                    </a>
                  </div>
                  <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/lipistic-part-1-2026">Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative">
                      <h4>Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left" />
                    <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Lipstick 2026 A bride with secret and scars. A lipstick with power that people would kill for. And a rich man with dark ...</div>
                    <div className="genres float-left h-[40px]">
                      <div className="mta float-left h-[12px] overflow-hidden">
                        <a href="/genre/adult-18" rel="tag">Adult 18+</a>
                        <a href="/genre/bollywood-hindi" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="sidebar right scrolling float-right h-full overflow-hidden right-0 top-0">
              <div>
                <aside className="widget_text widget float-left" id="custom_html-9">
                  <h2 className="widget-title block float-left overflow-hidden relative">Contact or Report Us.</h2>
                  <div className="textwidget float-left">
                    <p style={{ textAlign: "center" }}>
                      <a href="/contact-us">
                        <img className={"alignnone \x73ize-full wp-image-86358"} alt="" width="200" height="100" />
                      </a>
                    </p>
                  </div>
                </aside>
                <ImportedAsideLatestUpdates />
                <ImportedAsideCategories />
                <aside className="widget float-left" id="ai_widget-20">
                  <div style={{ margin: "8px 0px", clear: "both" }} />
                </aside>
              </div>
            </div>
          </div>
        </div>
        <footer className="main float-left">
          <div className="fbox">
            <div className="fcmpbox [box-shadow:rgba(0,0,0,0.7)_0px_10px_25px_-7px] float-left">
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
    <header className="main [box-shadow:rgba(0,0,0,0.4)_0px_1px_5px] float-left h-[70px] fixed z-104" style={{ opacity: "1" }} id="header">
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
                  <li id="menu-item-65582">
                    <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                  </li>
                  <li id="menu-item-75498">
                    <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                  </li>
                  <li id="menu-item-52">
                    <a href="/genre/bollywood-hindi">Bollywood Hindi</a>
                  </li>
                  <li id="menu-item-56">
                    <a href="/genre/hollywood-english">English (Hollywood)</a>
                  </li>
                  <li id="menu-item-62">
                    <a href="/genre/tamil">Tamil</a>
                  </li>
                  <li id="menu-item-63">
                    <a href="/genre/telugu">Telugu</a>
                  </li>
                  <li id="menu-item-61">
                    <a href="/genre/malayalam">Malayalam</a>
                  </li>
                  <li id="menu-item-58">
                    <a href="/genre/kannada">Kannada</a>
                  </li>
                  <li id="menu-item-60">
                    <a href="/genre/korean">Korean</a>
                  </li>
                  <li id="menu-item-57">
                    <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                  </li>
                  <li id="menu-item-65">
                    <a href="/genre/turkish">Turkish</a>
                  </li>
                  <li id="menu-item-64">
                    <a href="/genre/spanish">Spanish</a>
                  </li>
                  <li id="menu-item-53">
                    <a href="/genre/dual-audio">Dual Audio</a>
                  </li>
                  <li id="menu-item-55">
                    <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                  </li>
                  <li id="menu-item-54">
                    <a href="/genre/hevc-collection">HEVC Collection</a>
                  </li>
                  <li id="menu-item-66">
                    <a href="/genre/tv-web-series">Tv &amp; Web Series</a>
                  </li>
                  <li id="menu-item-110925">
                    <a href="/genre/pakistani-movies">Pakistani Movies</a>
                  </li>
                  <li id="menu-item-44942">
                    <a href="/genre/tv-show">TV Show</a>
                  </li>
                  <li id="menu-item-67">
                    <a href="/genre/others">Others</a>
                  </li>
                </ul>
              </li>
              <li className="genres menu-item-has-children" id="menu-item-34">
                <a href="#">Genres</a>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[500px] absolute top-[70px]">
                  <li id="menu-item-65655">
                    <a href="/genre/anime">Anime</a>
                  </li>
                  <li id="menu-item-58143">
                    <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                  </li>
                  <li id="menu-item-35">
                    <a href="/genre/action">Action</a>
                  </li>
                  <li id="menu-item-36">
                    <a href="/genre/adventure">Adventure</a>
                  </li>
                  <li id="menu-item-62148">
                    <a href="/genre/biographical">Biography</a>
                  </li>
                  <li id="menu-item-37">
                    <a href="/genre/comedy">Comedy</a>
                  </li>
                  <li id="menu-item-38">
                    <a href="/genre/crime">Crime</a>
                  </li>
                  <li id="menu-item-65310">
                    <a href="/genre/documentary">Documentary</a>
                  </li>
                  <li id="menu-item-39">
                    <a href="/genre/drama">Drama</a>
                  </li>
                  <li id="menu-item-40">
                    <a href="/genre/fantasy">Fantasy</a>
                  </li>
                  <li id="menu-item-41">
                    <a href="/genre/horror">Horror</a>
                  </li>
                  <li id="menu-item-42">
                    <a href="/genre/mystery">Mystery</a>
                  </li>
                  <li id="menu-item-48">
                    <a href="/genre/psychological">Psychological</a>
                  </li>
                  <li id="menu-item-43">
                    <a href="/genre/romance">Romance</a>
                  </li>
                  <li id="menu-item-44">
                    <a href="/genre/sci-fi">Sci-Fi</a>
                  </li>
                  <li id="menu-item-45">
                    <a href="/genre/thriller">Thriller</a>
                  </li>
                  <li id="menu-item-46">
                    <a href="/genre/sports">Sports</a>
                  </li>
                  <li id="menu-item-47">
                    <a href="/genre/war">War</a>
                  </li>
                  <li id="menu-item-80238">
                    <a href="/genre/western">Western</a>
                  </li>
                </ul>
              </li>
              <li className="menu-item-has-children" id="menu-item-70169">
                <a href="#">Special Categories</a>
                <ul className="sub-menu [box-shadow:rgba(0,0,0,0.2)_0px_5px_10px_0px] max-w-[200px] absolute top-[70px]">
                  <li id="menu-item-66478">
                    <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                  </li>
                  <li id="menu-item-71378">
                    <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                  </li>
                  <li id="menu-item-71377">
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
        <div className="headitems float-right relative">
          <div className="search float-left" id="advc-menu">
            <form method="get" id="searchform">
              <input type="text" placeholder="Search..." name="s" id="s" defaultValue="" autoComplete="off" />
              <button className={"search-button cursor-pointer absolute right-0 top-0 [&:focus]:outline-none!"} type="submit">
                <span className="icon-search2" />
              </button>
            </form>
          </div>
        </div>
        <div className="live-search float-left absolute right-0 top-[70px]" />
      </div>
    </header>
  );
}

function ImportedArticle() {
  return (
    <article className="item movies float-left relative" id="post-118693">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | [Epi 1-10 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/dark-2017-hindi">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/dark-2017-hindi">Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</h4>
        </div>
        <div className="metadata float-left"> <span className="imdb">IMDb: 8.7</span> <span>212 views</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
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
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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
    <article className="item movies float-left relative" id="post-97961">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG & German] WEB-DL 720p HEVC | [S01-2 Complete & S03 Epi 1-2 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/maxton-hall-the-world-between-us">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/maxton-hall-the-world-between-us">Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.1</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Maxton Hall The World Between Us : Quick-witted scholarship student Ruby unwittingly witnesses a secret at Maxton Hall. ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="item movies float-left relative" id="post-118772">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"The Substitute [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-substitute-2026">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-substitute-2026">The Substitute [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>The Substitute [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.4</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Depicts the story of a high-achieving, low-income student who takes the College Scholastic Ability Test (CSAT) for another ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/korean" rel="tag">Korean</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/psychological" rel="tag">Psychological/Neo-Noir</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="item movies float-left relative" id="post-118837">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt="You Are My Lover Friend [2024] : Season 1 [Hindi ORG] WEB-DL 720p HEVC | [Complete]" />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Hindi Dub ORG</span>
        </div>
        <a href="/movie/you-are-my-lover-friend-2024">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/you-are-my-lover-friend-2024">You Are My Lover Friend [2024] : Season 1 [Hindi ORG] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>You Are My Lover Friend [2024] : Season 1 [Hindi ORG] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.4</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Two friends find fulfillment in aiding military families, one in banking and the other through media. Their teenage friendship ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
            <a href="/genre/romance" rel="tag">Romance</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="item movies float-left relative" id="post-118110">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/psyren-2026">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/psyren-2026">Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Psyren [2026] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.1</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Ageha Yoshina picks up a mysterious “red phone card” left behind in a public telephone booth. A few days later, ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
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
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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
    <article className="item movies float-left relative" id="post-118801">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"The Sacred Jewel [2026] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Epi 1-2 Added]"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/the-sacred-jewel-2026">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/the-sacred-jewel-2026">The Sacred Jewel [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-2 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>The Sacred Jewel [2026] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Epi 1-2 Added]</h4>
        </div>
        <div className="metadata float-left" />
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Set in the year 1258 during the Goryeo Dynasty, as a 30-year war with the Mongols nears defeat, a convoy sets out on a ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/korean" rel="tag">Korean</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle7() {
  return (
    <article className="item movies float-left relative" id="post-118798">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Vivant [2023] : Season 1 Dual/Multi Audio [Hindi ORG, Jap & ENG] WEB-DL 720p HEVC | [Complete]"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/vivant-2023">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/vivant-2023">Vivant [2023] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Vivant [2023] : Season 1 Dual/Multi Audio [Hindi ORG, Jap &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left" />
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Yusuke travels to Balka to recover a $90M overpayment but money has been spread to subcontractors. Betrayed by a taxi driver ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/japanese-chinese" rel="tag">Japanese &amp; Chinese</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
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
    <article className="item movies float-left relative" id="post-105954">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [S01 Complete & S02 Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.3</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/dexter-resurrection">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/dexter-resurrection">Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [S01 Complete &amp; S02 Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Dexter: Resurrection : Season 1-2 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [S01 Complete &amp; S02 Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 9.3</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Dexter Resurrection : Dexter Morgan awakens from a coma and sets out for New York City, determined to find Harrison and make ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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
    <article className="item movies float-left relative" id="post-118785">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/power-rangers-dinothunder-2004">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/power-rangers-dinothunder-2004">Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Power Rangers DinoThunder [2004] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left" />
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Power Rangers Dino Thunder : A team of unlikely personalities join forces to help save the Earth from the scheming Mesogog, a ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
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
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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

function ImportedArticle10() {
  return (
    <article className="item movies float-left relative" id="post-95023">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p & 1080p HEVC | [S01-2 Complete & S03 Epi 1-6 Added]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/percy-jackson-and-the-olympians">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/percy-jackson-and-the-olympians">Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p &amp; 1080p HEVC | [S01-2 Complete &amp; S03 Epi 1-6 Added]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Percy Jackson and the Olympians : Season 1-3 WEB-DL 720p &amp; 1080p HEVC | [S01-2 Complete &amp; S03 Epi 1-6 Added]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.6</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Percy Jackson &amp; the Olympians : Demigod Percy Jackson leads a quest across America to prevent a war among the Olympian gods.</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="/genre/action-adventure" rel="tag">Action &amp; Adventure</a>
            <a href="/genre/adventure" rel="tag">Adventure</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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
    <article className="item movies float-left relative" id="post-62338">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Hotel Del Luna [2019] : Season 1 Dual Audio [Hindi ORG & Korean] WEB-DL 720p HEVC | [Complete]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/hotel-del-luna-season-1">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/hotel-del-luna-season-1">Hotel Del Luna [2019] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Hotel Del Luna [2019] : Season 1 Dual Audio [Hindi ORG &amp; Korean] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left">
          <span className="imdb">IMDb: 8.2</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   When he’s invited to manage a hotel for dead souls, an elite hotelier gets to know the establishment’s ancient ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/dual-audio" rel="tag">Dual Audio</a>
            <a href="/genre/fantasy" rel="tag">Fantasy</a>
            <a href="/genre/others" rel="tag">Foreign OR Others</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/hindi-dubbed" rel="tag">Hindi Dubbed</a>
            <a href="/genre/horror" rel="tag">Horror</a>
            <a href="/genre/korean" rel="tag">Korean</a>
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
    <article className="item movies float-left relative" id="post-118703">
      <div className="poster float-left h-full overflow-hidden relative">
        <img alt={"Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG & ENG] WEB-DL 720p HEVC | [Complete]"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">Dual Audio ORG</span>
        </div>
        <a href="/movie/power-rangers-s-p-d-2005">
          <div className="see h-full absolute right-0 top-0 transition-none z-1" />
        </a>
      </div>
      <div className="data float-left [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/power-rangers-s-p-d-2005">Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative">
          <h4>Power Rangers S.P.D. [2005] : Season 1 Dual Audio [Hindi ORG &amp; ENG] WEB-DL 720p HEVC | [Complete]</h4>
        </div>
        <div className="metadata float-left" />
        <div className="texto float-left h-[85px] overflow-hidden">Screenshots   Power Rangers SPD : When the Earth is threatened by the evil Troobian empire, the SPD (Space Patrol Delta) police force ...</div>
        <div className="genres float-left h-[40px]">
          <div className="mta float-left h-[12px] overflow-hidden">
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
            <a href="/genre/hollywood-english" rel="tag">Hollywood English</a>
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

function ImportedAsideLatestUpdates() {
  return (
    <aside className="widget float-left" id="dtw_content-6">
      <h2 className="widget-title block float-left overflow-hidden relative">Latest Updates</h2>
      <div className="dtw_content">
        <article className="w_item_b float-left h-[90px] relative" id="post-118693">
          <a href="/movie/dark-2017-hindi">
            <div className="image h-[90px] left-0 overflow-hidden absolute top-0">
              <img alt={"Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub & ENG] WEB-DL 480p, 720p & 1080p HEVC | [Epi 1-10 Added]"} />
            </div>
            <div className="data float-left">
              <h3>Dark [2017] : Season 1 Dual Audio [Hindi HQ Dub &amp; ENG] WEB-DL 480p, 720p &amp; 1080p HEVC | [Epi 1-10 Added]</h3>
              <span className="wextra float-left">
                <b><i className="icon-star2" /> 8.7</b>
              </span>
            </div>
          </a>
        </article>
        <article className="w_item_b float-left h-[90px] relative" id="post-118847">
          <a href="/movie/i-really-love-my-husband-2025-web-dl-480p-720p-1080p-gdrive">
            <div className="image h-[90px] left-0 overflow-hidden absolute top-0">
              <img alt={"I Really Love My Husband (2025) Dual Audio [Hindi ORG & ENG] WEB-DL 480p, 720p & 1080p | GDRive"} />
            </div>
            <div className="data float-left">
              <h3>I Really Love My Husband (2025) Dual Audio [Hindi ORG &amp; ENG] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
              <span className="wdate float-left">2025</span>
              <span className="wextra float-left">
                <b><i className="icon-star2" /> 0</b>
              </span>
            </div>
          </a>
        </article>
        <article className="w_item_b float-left h-[90px] relative" id="post-118840">
          <a href="/movie/bouma-2026">
            <div className="image h-[90px] left-0 overflow-hidden absolute top-0">
              <img alt={"Bouma (2026) Dual Audio [Hindi ORG & Malayalam] WEB-DL 480p, 720p & 1080p | GDRive"} />
            </div>
            <div className="data float-left">
              <h3>Bouma (2026) Dual Audio [Hindi ORG &amp; Malayalam] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
              <span className="wdate float-left">2026</span>
              <span className="wextra float-left">
                <b><i className="icon-star2" /> 8.4</b>
              </span>
            </div>
          </a>
        </article>
        <article className="w_item_b float-left h-[90px] relative" id="post-97961">
          <a href="/movie/maxton-hall-the-world-between-us">
            <div className="image h-[90px] left-0 overflow-hidden absolute top-0">
              <img alt={"Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG & German] WEB-DL 720p HEVC | [S01-2 Complete & S03 Epi 1-2 Added]"} />
            </div>
            <div className="data float-left">
              <h3>Maxton Hall: The World Between Us : Season 1-3 Dual/Multi Audio [Hindi ORG, ENG &amp; German] WEB-DL 720p HEVC | [S01-2 Complete &amp; S03 Epi 1-2 Added]</h3>
              <span className="wextra float-left">
                <b><i className="icon-star2" /> 8.1</b>
              </span>
            </div>
          </a>
        </article>
        <article className="w_item_b float-left h-[90px] relative" id="post-118824">
          <a href="/movie/krishnamma-2024-web-dl-480p-720p-1080p-gdrive">
            <div className="image h-[90px] left-0 overflow-hidden absolute top-0">
              <img alt={"Krishnamma (2024) Dual Audio [Hindi ORG & Telugu] WEB-DL 480p, 720p & 1080p | GDRive"} />
            </div>
            <div className="data float-left">
              <h3>Krishnamma (2024) Dual Audio [Hindi ORG &amp; Telugu] WEB-DL 480p, 720p &amp; 1080p | GDRive</h3>
              <span className="wdate float-left">2024</span>
              <span className="wextra float-left">
                <b><i className="icon-star2" /> 0</b>
              </span>
            </div>
          </a>
        </article>
      </div>
    </aside>
  );
}

function ImportedAsideCategories() {
  return (
    <aside className="widget_text widget float-left" id="custom_html-2">
      <h2 className="widget-title block float-left overflow-hidden relative">Categories</h2>
      <div className="textwidget float-left">
        <aside className="widget widget_text float-left" id="text-2">
          <div className="textwidget float-left">
            <aside className="widget float-left" id="categories-2">
              <ul>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/oscar-winning-movies">Oscar Winning Movies</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/imdb-top-250-movies">IMDb Top 250 Movies</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/anime">Anime</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/dc-marvel-or-other-superhero-movies-tv-series">DC, Marvel or Superhero Movies &amp; TV Series</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/4k-ultra-hd-2160p">4K ULTRA-HD 2160p</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/bluray-new-released-slide-of-homepage">2K 1080p Full HD</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/sports-related-movies">Sports Related Movies </a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/animation">Animation &amp; Cartoon Movies</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/bollywood-hindi">Bollywood Hindi Movies</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/hollywood-english">English (Hollywood)</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/tamil">Tamil</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/telugu">Telugu</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/malayalam">Malayalam</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/kannada">Kannada</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/korean">Korean</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/japanese-chinese">Japanese &amp; Chinese</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/turkish">Turkish</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/spanish">Spanish</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/dual-audio">Dual Audio</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/hindi-dubbed">Hindi Dubbed</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/hevc-collection">HEVC Collection</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/tv-web-series">TV &amp; Web Series</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/pakistani-movies">Pakistani Movies</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/tv-show">TV Show</a>
                </li>
                <li className="overflow-hidden text-ellipsis whitespace-nowrap">
                  <a href="/genre/others">Foreign Movies OR Other Industry (Mixed)</a>
                </li>
              </ul>
            </aside>
          </div>
        </aside>
        <aside className="widget_text widget float-left" id="custom_html-5">
          <div className="textwidget float-left" />
        </aside>
      </div>
    </aside>
  );
}

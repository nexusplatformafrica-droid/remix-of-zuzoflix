import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/genre.bollywood-hindi.css?raw";

export const Route = createFileRoute("/genre_/bollywood-hindi")({
  head: () => ({ meta: [{ title: "Bollywood Hindi Archives | MLWBD.COM" }] }),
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
                      <li className="current-menu-item w-1/2">
                        <a aria-current="page" href="#">Bollywood Hindi</a>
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
                <h1>Bollywood Hindi</h1>
              </header>
              <div className="desc_category float-left w-full" />
              <div className="items float-left w-full">
                <article className="item movies float-left relative" id="post-118810">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Sahan (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 5.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/sahan-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/sahan-2026">Sahan (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>May. 20, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Sahan (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 5.5</span> <span>2026</span> <span>104 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Imran Sheikh is a man of dual identities, maintaining a polished, gentlemanly image in public while harboring a volatile ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle />
                <ImportedArticle2 />
                <article className="item movies float-left relative" id="post-97106">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete & S05 Epi 1-11 Added]"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-great-indian-kapil-show">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-great-indian-kapil-show">The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete &amp; S05 Epi 1-11 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Great Indian Kapil Show : Season 1-5 Hindi WEB-DL 720p HEVC | [S01-4 Complete &amp; S05 Epi 1-11 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Comedian Kapil Sharma hosts this laugh-out-loud variety talk show with celebrity guests, hilarious antics and his signature ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-movie" rel="tag">TV Movie</a>
                        <a href="/genre/tv-show" rel="tag">TV Show</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118779">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Eetha (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/eetha-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/eetha-2026">Eetha (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Eetha (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>150 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Vithabai Narayangaonkar, a renowned Marathi Tamasha and Lavani performer rises from humble beginnings to become one of ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118776">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/o-saathi-re-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/o-saathi-re-2026">O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>O Saathi Re [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A divorcing couple experiences a growth of affection as they navigate the complexities and imbalances within their relationship.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118745">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dalimb (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/dalimb-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dalimb-2026">Dalimb (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 04, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dalimb (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span>2026</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dalimb is a psychological thriller that follows a desperate father’s search for his missing child, drawing audiences ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118584">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Gunmaaster G9 (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/gunmaaster-g9-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/gunmaaster-g9-2026">Gunmaaster G9 (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 27, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Gunmaaster G9 (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>142 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Gunmaster G9 (2026) Gun maaster G9 (2026) A man in love takes extreme measures to be with the woman he desires, facing off ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118684">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/lipistic-part-1-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/lipistic-part-1-2026">Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Lipistic – Part 1 [2026] : Season 1 Hindi WEB-DL 720p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Lipstick 2026 A bride with secret and scars. A lipstick with power that people would kill for. And a rich man with dark ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/adult-18" rel="tag">Adult 18+</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118591">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Yeh Prem Mol Liya (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/yeh-prem-mol-liya-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/yeh-prem-mol-liya-2026">Yeh Prem Mol Liya (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 27, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Yeh Prem Mol Liya (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>173 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A heartfelt romantic family drama about two best friends whose close bond slowly turns into love. But one lie creates ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle3 />
                <article className="item movies float-left relative" id="post-118622">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Ishaara – A Campus Beats Movie (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/ishaara-a-campus-beats-movie-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/ishaara-a-campus-beats-movie-2026-web-dl-480p-720p-1080p-gdrive">Ishaara – A Campus Beats Movie (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 27, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Ishaara – A Campus Beats Movie (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>120 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Ishara A worried Ishaan reminisces on Neel’s podcast about his love story with Netra, a Gen Z girl who found dance, ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle4 />
                <article className="item movies float-left relative" id="post-114479">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"The Narmada Story (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/the-narmada-story-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/the-narmada-story-2026">The Narmada Story (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jun. 12, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>The Narmada Story (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>121 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A mother from a tribal community in Madhya Pradesh stands defiant against powerful predators pursuing her daughter. With a ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118568">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Bhedh: Sach Ki Keemat [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/bhedh-sach-ki-keemat-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/bhedh-sach-ki-keemat-2026">Bhedh: Sach Ki Keemat [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Bhedh: Sach Ki Keemat [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Bhedh Sach Ki Keemat Bhed: Sach Ki Keemat Bhed Sach Ki Keemat : A senior police officer investigates the murder of a college ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118578">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Hanuman Ansh (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/hanuman-ansh-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/hanuman-ansh-2026-web-dl-480p-720p-1080p-gdrive">Hanuman Ansh (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Aug. 07, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Hanuman Ansh (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.5</span> <span>2026</span> <span>150 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A grieving boy seeks God to meet his departed mother, and in finding the divine, learns to serve humanity with miracles of ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118506">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Delhi 2021 (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/delhi-2021-2026-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/delhi-2021-2026-web-dl-480p-720p-1080p-gdrive">Delhi 2021 (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 25, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Delhi 2021 (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>117 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The second wave of the deadly coronavirus pandemic is raging in the Delhi NCR region. In the midst of this horror, the lives ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118476">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Party Animals (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.5</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/party-animals-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/party-animals-2026">Party Animals (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 20, 2026</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Party Animals (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 9.5</span> <span>2026</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Mann Patel and Armaan Khanna, two childhood best friends, reunite for a night out. What follows is a night full of chaos, ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118424">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Kaali Kheti (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/kaali-kheti-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/kaali-kheti-2026">Kaali Kheti (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 20, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Kaali Kheti (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2026</span> <span>109 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Kali Kheti (2026) A story of inheritance land, legacy, trauma and the cost of trying to bury the past to grow the future.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/horror" rel="tag">Horror</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118431">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Pratap (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/pratap-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/pratap-2026">Pratap (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Nov. 20, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Pratap (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span>2026</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A decorated encounter specialist is imprisoned for murder, leading to a journey of self-discovery revealing that his arrest is ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118436">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Nanhey Dil (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">PRE-HDRip</span>
                    </div>
                    <a href="/movie/nanhey-dil-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/nanhey-dil-2026">Nanhey Dil (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Nanhey Dil (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Set against the contrasting worlds of Mumbai’s slums and elite educational institutions, Nanhey Dil follows the journey ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/family" rel="tag">Family</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-73860">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dhindora : Season 1-2 Hindi WEB-DL 480p, 720p & 1080p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.7</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/dhindora-season-1">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dhindora-season-1">Dhindora : Season 1-2 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dhindora : Season 1-2 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span className="imdb">IMDb: 8.7</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   It revolves around Bhuvan and his family’s everyday lives, when an unexpected purchase leads to a series of events and ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118376">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Teen Tigada [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/teen-tigada-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/teen-tigada-2026">Teen Tigada [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Teen Tigada [2026] : Season 1 Hindi WEB-DL 720p HEVC | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Teen Tigada is an emotional drama about ambition, unexpected love, and the meaning of family.</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-115396">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dulhaniya Le Aaeegi (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.1</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/dulhaniya-le-aaeegi-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dulhaniya-le-aaeegi-2026">Dulhaniya Le Aaeegi (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Jul. 24, 2026</span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dulhaniya Le Aaeegi (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.1</span> <span>2026</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Dulhaniya Le Aayegi (2026) Dulhaniya Le Aaegi (2026) Follows Navya (the daughter of businessman Devi Prasad) whose ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-74927">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Campus Diaries : Season 1-2 Hindi WEB-DL 480p & 720p | [Complete]"} />
                    <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.6</div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/campus-diaries">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/campus-diaries">Campus Diaries : Season 1-2 Hindi WEB-DL 480p &amp; 720p | [Complete]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Campus Diaries : Season 1-2 Hindi WEB-DL 480p &amp; 720p | [Complete]</h4>
                    </div>
                    <div className="metadata float-left w-full">
                      <span className="imdb">IMDb: 8.6</span>
                    </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Campus Diaries is a coming-of-age drama of six students at Excel University. But this one is so-not-your-regular-college-drama ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/romance" rel="tag">Romance</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118309">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Animal (2023) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/animal-2023-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/animal-2023-web-dl-480p-720p-1080p-gdrive">Animal (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 01, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Animal (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2023</span> <span>201 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   The hardened son of a powerful industrialist returns home after years abroad and vows to take bloody revenge on those ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118315">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Jawan (2023) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/jawan-2023">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/jawan-2023">Jawan (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Sep. 07, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Jawan (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2023</span> <span>169 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   An emotional journey of a prison warden, driven by a personal vendetta while keeping up to a promise made years ago, recruits ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/action" rel="tag">Action</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/crime" rel="tag">Crime</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/thriller" rel="tag">Thriller</a>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="item movies float-left relative" id="post-118321">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt={"Dunki (2023) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/dunki-2023-web-dl-480p-720p-1080p-gdrive">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/dunki-2023-web-dl-480p-720p-1080p-gdrive">Dunki (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
                    </h3>
                    <span>Dec. 21, 2023</span>
                  </div>
                  <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Dunki (2023) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
                    </div>
                    <div className="metadata float-left w-full"> <span>2023</span> <span>159 min</span> </div>
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Four friends from a sleepy little village in Punjab share a common dream: to go to England. Their problem is that they have ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
                        <a href="/genre/adventure" rel="tag">Adventure</a>
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/comedy" rel="tag">Comedy</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                      </div>
                    </div>
                  </div>
                </article>
                <ImportedArticle5 />
                <article className="item movies float-left relative" id="post-117308">
                  <div className="poster float-left h-full overflow-hidden relative w-full">
                    <img alt="Ishqa Ishqa [2026] : Season 1 Hindi ORG WEB-DL 720p HEVC | [Epi 1-30 Added]" />
                    <div className="rating bottom-0 absolute right-0">
                      <span className="icon-star2" />
                    </div>
                    <div className="mepo left-[5px] absolute top-[5px]">
                      <span className="quality float-left">WEB-DL [HD]</span>
                    </div>
                    <a href="/movie/ishqa-ishqa-2026">
                      <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
                    </a>
                  </div>
                  <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
                    <h3>
                      <a href="/movie/ishqa-ishqa-2026">Ishqa Ishqa [2026] : Season 1 Hindi ORG WEB-DL 720p HEVC | [Epi 1-30 Added]</a>
                    </h3>
                    <span> </span>
                  </div>
                  <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
                    <div className="title float-left relative w-full">
                      <h4>Ishqa Ishqa [2026] : Season 1 Hindi ORG WEB-DL 720p HEVC | [Epi 1-30 Added]</h4>
                    </div>
                    <div className="metadata float-left w-full" />
                    <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Successful writer Kabir dates Suhani, who brings peace to his life. While writing the sequel to his hit novel Ishqa Ishqa, ...</div>
                    <div className="genres float-left h-[40px] w-full">
                      <div className="mta float-left h-[12px] overflow-hidden w-full">
                        <a href="#" rel="tag">Bollywood Hindi</a>
                        <a href="/genre/drama" rel="tag">Drama</a>
                        <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
                        <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="pagination float-left w-full">
                <span>Page 1 of 81</span>
                <span className="current">1</span>
                <a href="/genre/bollywood-hindi/page/2">2</a>
                <a href="/genre/bollywood-hindi/page/3">3</a>
                <a href="/genre/bollywood-hindi/page/4">4</a>
                <a href="/genre/bollywood-hindi/page/5">5</a>
                <a href="/genre/bollywood-hindi/page/6">6</a>
                <a className="arrow_pag" href="/genre/bollywood-hindi/page/2">
                  <i className="icon-caret-right" id="nextpagination" />
                </a>
              </div>
              <div className="resppages float-left w-full">
                <a href="/genre/bollywood-hindi/page/2">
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
                <ImportedAsideLatestUpdates />
                <ImportedAsideCategories />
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
                  <li className="current-menu-item w-[calc(33.3333%)]" id="menu-item-52">
                    <a aria-current="page" href="#">Bollywood Hindi</a>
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
    <article className="item movies float-left relative" id="post-118791">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Maatrubhumi: May War Rest in Peace (2026) Hindi PRE-HD 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">PRE-HDRip</span>
        </div>
        <a href="/movie/maatrubhumi">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/maatrubhumi">Maatrubhumi: May War Rest in Peace (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Dec. 04, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Maatrubhumi: May War Rest in Peace (2026) Hindi PRE-HD 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2026</span> <span>152 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Maatrubhumi May War Rest in Peace (2026) Based on the events that took place between the Indian and Chinese troops at the ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="#" rel="tag">Bollywood Hindi</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/history" rel="tag">History</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/war" rel="tag">War</a>
            <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle2() {
  return (
    <article className="item movies float-left relative" id="post-51813">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p & 1080p | [Complete]"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 9.1</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/panchayat-2020-hindi-720p-480p-web-hdrip-x264-esubs-ep-1-to-8">Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</a>
        </h3>
        <span> </span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Panchayat : Season 1-5 Hindi WEB-DL 480p, 720p &amp; 1080p | [Complete]</h4>
        </div>
        <div className="metadata float-left w-full">
          <span className="imdb">IMDb: 9.1</span>
        </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Panchayat : A comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="#" rel="tag">Bollywood Hindi</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/family" rel="tag">Family</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/tv-web-series" rel="tag">TV/WEB Series</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle3() {
  return (
    <article className="item movies float-left relative" id="post-117109">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Drishyam 3: The Conclusion (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.4</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/drishyam-3-the-conclusion-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/drishyam-3-the-conclusion-2026">Drishyam 3: The Conclusion (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Oct. 02, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Drishyam 3: The Conclusion (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.4</span> <span>2026</span> <span>150 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Drishyam: The Conclusion (2026) Drishyam The Conclusion (2026) Years after outsmarting the police, Vijay Salgaonkar’s ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="#" rel="tag">Bollywood Hindi</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/mystery" rel="tag">Mystery</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle4() {
  return (
    <article className="item movies float-left relative" id="post-116482">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Jeevan Ya Bheema Con? – Jeevan Bheema Yojana (2026) Hindi WEB-DL 480p, 720p & 1080p | GDRive"} />
        <div className="rating bottom-0 absolute right-0"><span className="icon-star2" /> 8.2</div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [HD]</span>
        </div>
        <a href="/movie/jeevan-ya-bheema-con-jeevan-bheema-yojana-2026">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/jeevan-ya-bheema-con-jeevan-bheema-yojana-2026">Jeevan Ya Bheema Con? – Jeevan Bheema Yojana (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</a>
        </h3>
        <span>Sep. 04, 2026</span>
      </div>
      <div className="dtinfo left [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] absolute right-[-318px] top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Jeevan Ya Bheema Con? – Jeevan Bheema Yojana (2026) Hindi WEB-DL 480p, 720p &amp; 1080p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span className="imdb">IMDb: 8.2</span> <span>2026</span> <span>120 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   Jeevan and Yojna are a couple drowning in debt who hatch an insurance scheme after crossing paths with Bheema, a stranger who ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="#" rel="tag">Bollywood Hindi</a>
            <a href="/genre/comedy" rel="tag">Comedy</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedArticle5() {
  return (
    <article className="item movies float-left relative" id="post-85202">
      <div className="poster float-left h-full overflow-hidden relative w-full">
        <img alt={"Pathaan (2023) Hindi EXTENDED WEB-DL 360p, 480p, 720p, 1080p & 4K UHD 2160p | GDRive"} />
        <div className="rating bottom-0 absolute right-0">
          <span className="icon-star2" />
        </div>
        <div className="mepo left-[5px] absolute top-[5px]">
          <span className="quality float-left">WEB-DL [4K]</span>
        </div>
        <a href="/movie/pathaan-2023">
          <div className="see h-full absolute right-0 top-0 transition-none w-full z-1" />
        </a>
      </div>
      <div className="data float-left w-full [@media_only_screen_and_(max-width:768px)]:block">
        <h3>
          <a href="/movie/pathaan-2023">Pathaan (2023) Hindi EXTENDED WEB-DL 360p, 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</a>
        </h3>
        <span>Jan. 25, 2023</span>
      </div>
      <div className="dtinfo right [box-shadow:rgba(0,0,0,0.6)_0px_15px_20px_-7px] h-[207px] left-[-318px] absolute top-[10px] w-[308px] z-3 [animation:0.5s_ease_0s_1_normal_none_running_fadeIn]">
        <div className="title float-left relative w-full">
          <h4>Pathaan (2023) Hindi EXTENDED WEB-DL 360p, 480p, 720p, 1080p &amp; 4K UHD 2160p | GDRive</h4>
        </div>
        <div className="metadata float-left w-full"> <span>2023</span> <span>146 min</span> </div>
        <div className="texto float-left h-[85px] overflow-hidden w-full">Screenshots   A soldier caught by enemies and presumed dead comes back to complete his mission, accompanied by old companions and foes. ...</div>
        <div className="genres float-left h-[40px] w-full">
          <div className="mta float-left h-[12px] overflow-hidden w-full">
            <a href="/genre/bluray-new-released-slide-of-homepage" rel="tag">2K 1080p Full HD</a>
            <a href="/genre/4k-ultra-hd-2160p" rel="tag">4K ULTRA HD 2160p</a>
            <a href="/genre/action" rel="tag">Action</a>
            <a href="#" rel="tag">Bollywood Hindi</a>
            <a href="/genre/crime" rel="tag">Crime</a>
            <a href="/genre/drama" rel="tag">Drama</a>
            <a href="/genre/hevc-collection" rel="tag">HEVC Collection</a>
            <a href="/genre/thriller" rel="tag">Thriller</a>
            <a href="/genre/war" rel="tag">War</a>
            <a href="/genre/war-politics" rel="tag">War &amp; Politics</a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ImportedAsideLatestUpdates() {
  return (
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
  );
}

function ImportedAsideCategories() {
  return (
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
                  <a href="#">Bollywood Hindi Movies</a>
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
  );
}

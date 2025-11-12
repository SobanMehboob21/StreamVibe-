import { useRef } from "react";
import type { Swiper as SwiperCore } from "swiper";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css/pagination";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay, Pagination } from "swiper/modules";

import castOne from "../assest/cast__one.webp";
import cTwo from "../assest/cTwo.webp";
import avatar__one from "../assest/avatar__one.webp";
import WatchMovieBannar from "../assest/WatchMovieBannar.webp";
import "../stylesheet/MoviesOpen.css";
import { Link } from "react-router-dom";
import "../stylesheet/Movies.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const MoviesOpen = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const sectionRefer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Animate the whole section when scrolled into view
      gsap.from(".swiper__bannar__content img", {
        opacity: 0,
        scale: 1.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate text content inside each banner
      gsap.from(".bannar__content__Wrapp .main__heading", {
        x: -100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".bannar__content__Wrapp .main__parag", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".bannar__btns", {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        delay: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".movies__open__details",
        scroller: "body",
        start: "top 80%",
        end: "top 10%",
        scrub: 3,
      },
    });

    tl.from(".side__details", {
      opacity: 0,
      duration: 2,
      delay:1,
      stagger: 0.5,
      ease: "power2.out",
    })
      .from(".movie__desp", {
        opacity: 0,

        duration: 2,
        delay:1,
        stagger: 0.5,
        ease: "power2.out",
      })
      .from(".movies__detail__cast", {
        opacity: 0,

        duration: 2,
        delay:1,
        stagger: 0.5,
        ease: "power2.out",
      })
      .from(".reviws", {
        opacity: 0,

        duration: 2,
        delay:1,
        stagger: 0.5,
        ease: "power2.out",
      });
  });

  return (
    <>
      <section ref={sectionRef} className="Movies__shows main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="moivies__bannar__wrapper">
                <div className="swiper__bannar__content">
                  <div className="swiper__arrows">
                    <button className="swiper__arrow swiper__arrow__margin swiper1-prev">
                      <i className="ri-arrow-left-line"></i>
                    </button>
                    <div className="swiper1-pagination"></div>
                    <button className="swiper__arrow swiper1-next">
                      <i className="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
                <div className="movies__swiper__bannar__wrapper">
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation={{
                      prevEl: ".swiper1-next",
                      nextEl: ".swiper1-prev",
                    }}
                    pagination={{
                      el: ".swiper1-pagination",
                      clickable: true,
                    }}
                    onBeforeInit={(swiper: SwiperCore) => {
                      if (
                        typeof swiper.params.navigation !== "boolean" &&
                        swiper.params.navigation
                      ) {
                        swiper.params.navigation.prevEl = ".swiper1-prev";
                        swiper.params.navigation.nextEl = ".swiper1-next";
                      }
                      if (
                        typeof swiper.params.pagination !== "boolean" &&
                        swiper.params.pagination
                      ) {
                        swiper.params.pagination.el = ".swiper1-pagination";
                      }
                    }}
                    // autoplay={{ delay: 2000 }}
                    //   slidesPerView={4}
                    //   spaceBetween={20}
                    //   autoplay={{ delay: 3000 }}

                    className="mySwiper"
                  >
                    <SwiperSlide>
                      <div className="swiper__bannar__content">
                        <img src={WatchMovieBannar} />
                        <div className="bannar__content__Wrapp">
                          <div className="bannar__movie__title main__heading">
                            Avengers : Endgame
                          </div>
                          <div className="bannar__movie__parag main__parag">
                            With the help of remaining allies, the Avengers must
                            assemble once more in order to undo Thanos's actions
                            and undo the chaos to the universe, no matter what
                            consequences may be in store, and no matter who they
                            face... Avenge the fallen.
                          </div>
                          <div className="bannar__btns">
                            <Link to="/Watch" className="d__btn">
                              <i className="ri-play-large-fill"></i> Play Now
                            </Link>
                            <div className="more__func">
                              <button className="p__btn">
                                <i className="ri-add-fill"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-thumb-up-line"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-volume-up-line"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>

                    <SwiperSlide>
                      <div className="swiper__bannar__content">
                        <img src={WatchMovieBannar} />
                        <div className="bannar__content__Wrapp">
                          <div className="bannar__movie__title main__heading">
                            Avengers : Endgame
                          </div>
                          <div className="bannar__movie__parag main__parag">
                            With the help of remaining allies, the Avengers must
                            assemble once more in order to undo Thanos's actions
                            and undo the chaos to the universe, no matter what
                            consequences may be in store, and no matter who they
                            face... Avenge the fallen.
                          </div>
                          <div className="bannar__btns">
                            <Link to="/Watch" className="d__btn">
                              <i className="ri-play-large-fill"></i> Play Now
                            </Link>
                            <div className="more__func">
                              <button className="p__btn">
                                <i className="ri-add-fill"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-thumb-up-line"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-volume-up-line"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>

                    <SwiperSlide>
                      <div className="swiper__bannar__content">
                        <img src={WatchMovieBannar} />
                        <div className="bannar__content__Wrapp">
                          <div className="bannar__movie__title main__heading">
                            Avengers : Endgame
                          </div>
                          <div className="bannar__movie__parag main__parag">
                            With the help of remaining allies, the Avengers must
                            assemble once more in order to undo Thanos's actions
                            and undo the chaos to the universe, no matter what
                            consequences may be in store, and no matter who they
                            face... Avenge the fallen.
                          </div>
                          <div className="bannar__btns">
                            <Link to="/Watch" className="d__btn">
                              <i className="ri-play-large-fill"></i> Play Now
                            </Link>
                            <div className="more__func">
                              <button className="p__btn">
                                <i className="ri-add-fill"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-thumb-up-line"></i>
                              </button>
                              <button className="p__btn">
                                <i className="ri-volume-up-line"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="movies__open__details main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row">
                <div className="col-lg-12 col-12">
                  <div className="detail__description movie__desp">
                    <div className="desctip__heading">Description</div>
                    <div className="desctip__praag">
                      A fiery young man clashes with an unflinching forest
                      officer in a south Indian village where spirituality, fate
                      and folklore rule the lands.
                    </div>
                  </div>
                </div>
                <div className="col-lg-12 col-12">
                  <div className="detail__description movies__detail__cast">
                    <div className="detail__cast__swiper">
                      <div className="desctip__heading">Cast</div>

                      <div className="swiper__arrows">
                        <button className="swiper__arrow swiper__arrow__margin swiper__arrow--prev__cast arrow__left">
                          <i className="ri-arrow-left-line"></i>
                        </button>

                        <button className="swiper__arrow swiper__arrow--next__cast">
                          <i className="ri-arrow-right-line"></i>
                        </button>
                      </div>
                    </div>
                    <div className="detail__Swiper__wrap">
                      <Swiper
                        modules={[Navigation]}
                        navigation={{
                          prevEl: ".swiper__arrow--prev__cast",
                          nextEl: ".swiper__arrow--next__cast",
                        }}
                        onBeforeInit={(swiper: SwiperCore) => {
                          if (
                            typeof swiper.params.navigation !== "boolean" &&
                            swiper.params.navigation
                          ) {
                            swiper.params.navigation.prevEl =
                              ".swiper__arrow--prev__cast";
                            swiper.params.navigation.nextEl =
                              ".swiper__arrow--next__cast";
                          }
                        }}
                        slidesPerView={8}
                        spaceBetween={10}
                        className="mySwiper"
                      >
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={cTwo} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                        <SwiperSlide>
                          <img src={castOne} />
                        </SwiperSlide>
                      </Swiper>
                    </div>
                  </div>
                </div>

                <div className="col-lg-12 col-12">
                  <div className="detail__description reviws">
                    <div className="reviews___header">
                      <div className="desctip__heading ">Reviews</div>
                      <div className="review__btn">
                        <button className="p__btn">
                          <i className="ri-add-fill"></i> Add Your Review
                        </button>
                      </div>
                    </div>
                    <div className="review__swiper">
                      <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        slidesPerView={2}
                        spaceBetween={20}
                        navigation={{
                          prevEl: ".swiper__arrow--prevR",
                          nextEl: ".swiper__arrow--nextR",
                        }}
                        pagination={{
                          el: ".swiper__paginationR",
                          clickable: true,
                        }}
                        onBeforeInit={(swiper: SwiperCore) => {
                          if (
                            typeof swiper.params.navigation !== "boolean" &&
                            swiper.params.navigation
                          ) {
                            swiper.params.navigation.prevEl =
                              ".swiper__arrow--prevR";
                            swiper.params.navigation.nextEl =
                              ".swiper__arrow--nextR";
                          }
                          if (
                            typeof swiper.params.pagination !== "boolean" &&
                            swiper.params.pagination
                          ) {
                            swiper.params.pagination.el =
                              ".swiper__paginationR";
                          }
                        }}
                        breakpoints={{
                          0: {
                            slidesPerView: 1, // 👈 applies to 0px up to 429px
                            spaceBetween: 10,
                          },
                          430: {
                            slidesPerView: 2, // 👈 from 430px and above
                            spaceBetween: 20,
                          },
                        }}
                        className="mySwiper"
                      >
                        <SwiperSlide>
                          <div className="review__box">
                            <div className="review__box__header">
                              <div className="review__name">
                                <div className="r__name">Aniket Roy</div>
                                <div className="r__from">From India</div>
                              </div>
                              <div className="review__rating">
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <p className="r__num"> 4.5</p>
                              </div>
                            </div>
                            <div className="review__content">
                              This movie was recommended to me by a very dear
                              friend who went for the movie by herself. I went
                              to the cinemas to watch but had a houseful board
                              so couldn’t watch it.
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="review__box">
                            <div className="review__box__header">
                              <div className="review__name">
                                <div className="r__name">Aniket Roy</div>
                                <div className="r__from">From India</div>
                              </div>
                              <div className="review__rating">
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <p className="r__num"> 4.5</p>
                              </div>
                            </div>
                            <div className="review__content">
                              This movie was recommended to me by a very dear
                              friend who went for the movie by herself. I went
                              to the cinemas to watch but had a houseful board
                              so couldn’t watch it.
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="review__box">
                            <div className="review__box__header">
                              <div className="review__name">
                                <div className="r__name">Aniket Roy</div>
                                <div className="r__from">From India</div>
                              </div>
                              <div className="review__rating">
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <p className="r__num"> 4.5</p>
                              </div>
                            </div>
                            <div className="review__content">
                              This movie was recommended to me by a very dear
                              friend who went for the movie by herself. I went
                              to the cinemas to watch but had a houseful board
                              so couldn’t watch it.
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="review__box">
                            <div className="review__box__header">
                              <div className="review__name">
                                <div className="r__name">Aniket Roy</div>
                                <div className="r__from">From India</div>
                              </div>
                              <div className="review__rating">
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <i className="ri-star-s-fill"></i>
                                <p className="r__num"> 4.5</p>
                              </div>
                            </div>
                            <div className="review__content">
                              This movie was recommended to me by a very dear
                              friend who went for the movie by herself. I went
                              to the cinemas to watch but had a houseful board
                              so couldn’t watch it.
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>

                      <div className="swiper_arro">
                        <button className="swiper__arrow swiper__arrow--prevR arrow__style movie__open__arrow__margin">
                          <i className="ri-arrow-left-line"></i>
                        </button>
                        <div className="swiper__paginationR"></div>
                        <button className="swiper__arrow swiper__arrow--nextR arrow__style">
                          <i className="ri-arrow-right-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="side__details">
                <div className="side__detail__content">
                  <div className="side__detail__heading">
                    <i className="ri-calendar-line"></i>Released Year
                  </div>
                  <div className="side__detail__year">2022</div>
                </div>

                <div className="side__detail__content">
                  <div className="side__detail__heading">
                    <i className="ri-translate-2"></i>Released Year
                  </div>
                  <div className="side__more__items">
                    <ul>
                      <li>
                        <a href="">English</a>
                      </li>
                      <li>
                        <a href="">Hindi</a>
                      </li>
                      <li>
                        <a href="">Tamil</a>
                      </li>
                      <li>
                        <a href="">Telegu</a>
                      </li>
                      <li>
                        <a href="">Kannada</a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="side__detail__content">
                  <div className="side__detail__heading">
                    <i className="ri-star-s-line"></i>Released Year
                  </div>
                  <div className="imdb__boxses">
                    <div className="side__detail__imdb__box">
                      <div className="imdb__title">IMDb</div>
                      <div className="imdb__rating">
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <p className="rating__num">4.5</p>
                      </div>
                    </div>

                    <div className="side__detail__imdb__box">
                      <div className="imdb__title">Streamvibe</div>
                      <div className="imdb__rating">
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <p className="rating__num">4</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="side__detail__content">
                  <div className="side__detail__heading">
                    <i className="ri-apps-2-line"></i> Gernes
                  </div>
                  <div className="side__more__items">
                    <ul>
                      <li>
                        <a href="">Action</a>
                      </li>
                      <li>
                        <a href="">Adventure</a>
                      </li>
                    </ul>
                  </div>
                </div>
                {/*  */}
                <div className="side__detail__content team__wrap">
                  <div className="side__detail__heading">Director</div>
                  <div className="managing__team">
                    <div className="team__image">
                      <img src={avatar__one} />
                    </div>
                    <div className="team__content">
                      <div className="team__name">Rishab Shetty</div>
                      <div className="team__place">From India</div>
                    </div>
                  </div>
                </div>

                <div className="side__detail__content team__wrap">
                  <div className="side__detail__heading">Director</div>
                  <div className="managing__team">
                    <div className="team__image">
                      <img src={avatar__one} />
                    </div>
                    <div className="team__content">
                      <div className="team__name">Rishab Shetty</div>
                      <div className="team__place">From India</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MoviesOpen;

import { useRef } from "react";
import type { Swiper as SwiperCore } from "swiper";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css/pagination";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay, Pagination } from "swiper/modules";
import movie__bannar__img__one from "../assest/movies__bannar__one.webp";
import swiper_img_one from "../assest/swiper__card__one.webp";
import swiper_img_three from "../assest/s__card__three.webp";
import freeTrialBg from "../assest/freeTrialBg.webp";
import c__img__3 from "../assest/c__img__3.webp";
import c__img__4 from "../assest/c__img__4.webp";
import c__img__5 from "../assest/c__img__5.webp";

import "../stylesheet/Movies.css";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);
const Movies = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

// swiper 1

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".one",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".one .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".two",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".two .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".three",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".three .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".four",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".four .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".five",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".five .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  // -------------2nd swiper

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".six",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".six .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".seven",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".seven .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".eight",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".eight .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".nine",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".nine .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".ten",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 50%",
        scrub: true,
      },
    });
    tl.from(".ten .swiper__card", {
      opacity: 0,
      delay: 1,
      duration: 1.5,
      stagger: 0.3,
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
                        <img src={movie__bannar__img__one} />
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
                            <Link to="/movie__open" className="d__btn">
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
                        <img src={movie__bannar__img__one} />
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
                            <Link to="/movie__open" className="d__btn">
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
                        <img src={movie__bannar__img__one} />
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
                            <Link to="/movie__open" className="d__btn">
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

      <section className="movies__show__cards main__padding">
        <div className="custom-container side__border">
          <div className="row">
            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Our Genres
                </div>
                <div className="m__s__tag">movies</div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--previ">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination"></div>
                <button className="swiper__arrow swiper__arrow--nextO">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom one">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--previ",
                    nextEl: ".swiper__arrow--nextO",
                  }}
                  pagination={{
                    el: ".swiper__pagination",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--previ";
                      swiper.params.navigation.nextEl = ".swiper__arrow--nextO";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination";
                    }
                  }}
                  autoplay={{ delay: 1500 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={c__img__3} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={c__img__4} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={c__img__5} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>

            {/*  */}

            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Popular Top 10 In Genres
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--previo">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__2"></div>
                <button className="swiper__arrow swiper__arrow--nextON">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom two">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--previo",
                    nextEl: ".swiper__arrow--nextON",
                  }}
                  pagination={{
                    el: ".swiper__pagination__2",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl =
                        ".swiper__arrow--previo";
                      swiper.params.navigation.nextEl =
                        ".swiper__arrow--nextON";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__2";
                    }
                  }}
                  autoplay={{ delay: 1300 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>

            {/*  */}

            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Trending Now
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--previou">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__3"></div>
                <button className="swiper__arrow swiper__arrow--nextONE">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom three">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--previou",
                    nextEl: ".swiper__arrow--nextONE",
                  }}
                  pagination={{
                    el: ".swiper__pagination__3",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl =
                        ".swiper__arrow--previou";
                      swiper.params.navigation.nextEl =
                        ".swiper__arrow--nextONE";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__3";
                    }
                  }}
                  // autoplay={{ delay: 1400 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}

            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  New Releases
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--previous">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__4"></div>
                <button className="swiper__arrow swiper__arrow--NextONE">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom four">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--previous",
                    nextEl: ".swiper__arrow--NextONE",
                  }}
                  pagination={{
                    el: ".swiper__pagination__4",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl =
                        ".swiper__arrow--previous";
                      swiper.params.navigation.nextEl =
                        ".swiper__arrow--NextONE";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__4";
                    }
                  }}
                  // autoplay={{ delay: 1500 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center swiper__card__body">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}
            <div className="col-lg-10 col-9">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Popular Top 10 In Genres
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--previouss">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__5"></div>
                <button className="swiper__arrow swiper__arrow--NExtONE">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top five">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--previouss",
                    nextEl: ".swiper__arrow--NExtONE",
                  }}
                  pagination={{
                    el: ".swiper__pagination__5",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl =
                        ".swiper__arrow--previouss";
                      swiper.params.navigation.nextEl =
                        ".swiper__arrow--NExtONE";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__5";
                    }
                  }}
                  // autoplay={{ delay: 1600 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="movies__show__cards main__padding">
        <div className="custom-container side__border">
          <div className="row">
            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Our Genres
                </div>
                <div className="m__s__tag">shows</div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--b">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__one"></div>
                <button className="swiper__arrow swiper__arrow--f">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom six">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--b",
                    nextEl: ".swiper__arrow--f",
                  }}
                  pagination={{
                    el: ".swiper__pagination__one",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--b";
                      swiper.params.navigation.nextEl = ".swiper__arrow--f";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__one";
                    }
                  }}
                  autoplay={{ delay: 1700 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body">
                        <div className="card__type">Action</div>
                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}
            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Popular Top 10 In Genres
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--ba">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__two"></div>
                <button className="swiper__arrow swiper__arrow--fr">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom seven">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--ba",
                    nextEl: ".swiper__arrow--fr",
                  }}
                  pagination={{
                    el: ".swiper__pagination__two",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--ba";
                      swiper.params.navigation.nextEl = ".swiper__arrow--fr";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__two";
                    }
                  }}
                  autoplay={{ delay: 1200 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_three} />
                      <div className="swiper__card__body">
                        <div className="card__Tags__wrap">
                          <div className="top__ones">Top 10 In</div>
                          <div className="card__type">Action</div>
                        </div>

                        <div className="card__btn">
                          <button className="card__navigation__btn">
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}
            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Trending Now
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--bac">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__three"></div>
                <button className="swiper__arrow swiper__arrow--fro">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom eight">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--bac",
                    nextEl: ".swiper__arrow--fro",
                  }}
                  pagination={{
                    el: ".swiper__pagination__three",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--bac";
                      swiper.params.navigation.nextEl = ".swiper__arrow--fro";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el =
                        ".swiper__pagination__three";
                    }
                  }}
                  autoplay={{ delay: 1300 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="card__type__clock ">
                          <i className="ri-eye-fill"></i>
                          2K
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}

            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  New Releases
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--back">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__four"></div>
                <button className="swiper__arrow swiper__arrow--fron">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top__bottom nine">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--back",
                    nextEl: ".swiper__arrow--fron",
                  }}
                  pagination={{
                    el: ".swiper__pagination__four",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--back";
                      swiper.params.navigation.nextEl = ".swiper__arrow--fron";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__four";
                    }
                  }}
                  autoplay={{ delay: 1400 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="card__center extra__margin">
                        <div className="r__time">Released at 14 April 2023</div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
            {/*  */}
            <div className="col-lg-10 col-6">
              <div className="heading__content">
                <div className="main__heading movies__swiper__main__heading">
                  Must - Watch Movies
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="swiper__arrows">
                <button className="swiper__arrow swiper__arrow__margin swiper__arrow--backk">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination__five"></div>
                <button className="swiper__arrow swiper__arrow--front">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="main__swiper__Wrap main__margin__top ten">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--backk",
                    nextEl: ".swiper__arrow--front",
                  }}
                  pagination={{
                    el: ".swiper__pagination__five",
                    clickable: true,
                  }}
                  onBeforeInit={(swiper: SwiperCore) => {
                    if (
                      typeof swiper.params.navigation !== "boolean" &&
                      swiper.params.navigation
                    ) {
                      swiper.params.navigation.prevEl = ".swiper__arrow--backh";
                      swiper.params.navigation.nextEl = ".swiper__arrow--front";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination__five";
                    }
                  }}
                  autoplay={{ delay: 1500 }}
                  slidesPerView={4}
                  spaceBetween={20}
                  // autoplay={{ delay: 3000 }
                  breakpoints={{
                    768: {
                      // tablets
                      slidesPerView: 5,
                      spaceBetween: 20,
                    },
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="swiper__card">
                      <img src={swiper_img_one} />
                      <div className="swiper__card__body extra__margin">
                        <div className="card__type__clock">
                          <i className="ri-time-fill"></i> 1h 30min
                        </div>

                        <div className="star__rating ">
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <i className="ri-star-s-fill"></i>
                          <p className="rating__numb">20K</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Movies;

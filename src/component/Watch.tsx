import React, { useRef } from "react";
import Accordion from "react-bootstrap/Accordion";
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
import episode__1__01 from "../assest/episode__1__01.webp";

import "../stylesheet/Watch.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const Watch = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  // const sectionRefer = useRef<HTMLDivElement>(null);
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
        //  markers:true,
         start: "top 60%",
         end: "top 15%",
         scrub: 3,
       },
     });

     tl.from(".show__episodes__heading", {
       opacity: 0,
       duration:2
     });
     tl.from(".show__episodes__dropdown", {
       opacity:0,
       duration: 1,
       delay: 1,
     });
     tl.from(".only__desc", {
       x: 2000,
       duration: 1,
       delay: 1,
     });
     tl.from(".movies__detail__cast", {
       y: 1000,
       duration: 2,
       delay: 2,
     });

     tl.from(".reviws", {
       x:1000,
       duration: 2,
       delay: 2,
     });
     tl.from(".side__details", {
       opacity: 0,
       duration: 1,
       delay: 1,
     });
   });



  return (
    <>
      <section ref={sectionRef} className="movies__open">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="movies__open__banner main__padding">
                <img src={WatchMovieBannar} />
                <div className="bannar__content__Wrapp">
                  <div className="bannar__movie__title main__heading">
                    Kantara
                  </div>
                  <div className="bannar__movie__parag main__parag">
                    A fiery young man clashes with an unflinching forest officer
                    in a south Indian village where spirituality, fate and
                    folklore rule the lands.
                  </div>
                  <div className="bannar__btns">
                    <button className="d__btn">
                      <i className="ri-play-large-fill"></i> Play Now
                    </button>
                    <button className="p__btn">
                      <i className="ri-add-fill"></i>
                    </button>
                    <button className="p__btn">
                      <i className="ri-add-fill"></i>
                    </button>
                    <button className="p__btn">
                      <i className="ri-add-fill"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="movies__open__details">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row">
                <div className="col-lg-12">
                  <div className="detail__description show__episodes">
                    <div className="show__episodes__heading">
                      Seasons and Episodes
                    </div>

                    <div className="show__episodes__dropdown">
                      <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                          <div className="show__episodes__wrap">
                            <Accordion.Header>
                              <div className="episodes__heading">
                                Season 01{" "}
                                <span className="episodes__heading__total">
                                  9 Episodes
                                </span>
                              </div>
                            </Accordion.Header>
                            <Accordion.Body>
                              <div className="episodes__body">
                                <div className="first__wrap">
                                  <div className="episode__num">01</div>
                                  <div className="episode__img">
                                    <img src={episode__1__01} />
                                    <div className="episode__icon">
                                      <i className="ri-play-large-line"></i>
                                    </div>
                                  </div>
                                </div>
                                <div className="sec__wrap">
                                  <div className="episode__title__wrap">
                                    <div className="episode__title">
                                      Chapter One : The Vanishing of Will Byers
                                    </div>
                                    <div className="episode__duration">
                                      <i className="ri-time-line"></i> 49 min
                                    </div>
                                  </div>
                                  <div className="episode__about">
                                    On his way from a friend’s house, young Will
                                    sees something terrifying . Nearby, a
                                    sinister secret lurks in the depths of a
                                    government lab.
                                  </div>
                                </div>
                              </div>
                            </Accordion.Body>
                            <Accordion.Body>
                              <div className="episodes__body">
                                <div className="first__wrap">
                                  <div className="episode__num">01</div>
                                  <div className="episode__img">
                                    <img src={episode__1__01} />
                                    <div className="episode__icon">
                                      <i className="ri-play-large-line"></i>
                                    </div>
                                  </div>
                                </div>
                                <div className="sec__wrap">
                                  <div className="episode__title__wrap">
                                    <div className="episode__title">
                                      Chapter One : The Vanishing of Will Byers
                                    </div>
                                    <div className="episode__duration">
                                      <i className="ri-time-line"></i> 49 min
                                    </div>
                                  </div>
                                  <div className="episode__about">
                                    On his way from a friend’s house, young Will
                                    sees something terrifying . Nearby, a
                                    sinister secret lurks in the depths of a
                                    government lab.
                                  </div>
                                </div>
                              </div>
                            </Accordion.Body>
                            <Accordion.Body>
                              <div className="episodes__body">
                                <div className="first__wrap">
                                  <div className="episode__num">01</div>
                                  <div className="episode__img">
                                    <img src={episode__1__01} />
                                    <div className="episode__icon">
                                      <i className="ri-play-large-line"></i>
                                    </div>
                                  </div>
                                </div>
                                <div className="sec__wrap">
                                  <div className="episode__title__wrap">
                                    <div className="episode__title">
                                      Chapter One : The Vanishing of Will Byers
                                    </div>
                                    <div className="episode__duration">
                                      <i className="ri-time-line"></i> 49 min
                                    </div>
                                  </div>
                                  <div className="episode__about">
                                    On his way from a friend’s house, young Will
                                    sees something terrifying . Nearby, a
                                    sinister secret lurks in the depths of a
                                    government lab.
                                  </div>
                                </div>
                              </div>
                            </Accordion.Body>
                            <Accordion.Body>
                              <div className="episodes__body">
                                <div className="first__wrap">
                                  <div className="episode__num">01</div>
                                  <div className="episode__img">
                                    <img src={episode__1__01} />
                                    <div className="episode__icon">
                                      <i className="ri-play-large-line"></i>
                                    </div>
                                  </div>
                                </div>
                                <div className="sec__wrap">
                                  <div className="episode__title__wrap">
                                    <div className="episode__title">
                                      Chapter One : The Vanishing of Will Byers
                                    </div>
                                    <div className="episode__duration">
                                      <i className="ri-time-line"></i> 49 min
                                    </div>
                                  </div>
                                  <div className="episode__about">
                                    On his way from a friend’s house, young Will
                                    sees something terrifying . Nearby, a
                                    sinister secret lurks in the depths of a
                                    government lab.
                                  </div>
                                </div>
                              </div>
                            </Accordion.Body>
                            <Accordion.Body>
                              <div className="episodes__body">
                                <div className="first__wrap">
                                  <div className="episode__num">01</div>
                                  <div className="episode__img">
                                    <img src={episode__1__01} />
                                    <div className="episode__icon">
                                      <i className="ri-play-large-line"></i>
                                    </div>
                                  </div>
                                </div>
                                <div className="sec__wrap">
                                  <div className="episode__title__wrap">
                                    <div className="episode__title">
                                      Chapter One : The Vanishing of Will Byers
                                    </div>
                                    <div className="episode__duration">
                                      <i className="ri-time-line"></i> 49 min
                                    </div>
                                  </div>
                                  <div className="episode__about">
                                    On his way from a friend’s house, young Will
                                    sees something terrifying . Nearby, a
                                    sinister secret lurks in the depths of a
                                    government lab.
                                  </div>
                                </div>
                              </div>
                            </Accordion.Body>
                          </div>
                        </Accordion.Item>
                      </Accordion>
                    </div>
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="detail__description only__desc">
                    <div className="desctip__heading">Description</div>
                    <div className="desctip__praag">
                      A fiery young man clashes with an unflinching forest
                      officer in a south Indian village where spirituality, fate
                      and folklore rule the lands.
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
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
                <div className="col-lg-12">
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
                          prevEl: ".swiper__arrows--prevR arrow__style",
                          nextEl: ".swiper__arrows--nextR",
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
                              ".swiper__arrows--prevR";
                            swiper.params.navigation.nextEl =
                              ".swiper__arrows--nextR";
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
                            slidesPerView: 1, // 👈 from 430px and above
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

                      <div className="swiper__arr">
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
                        4.5
                      </div>
                    </div>

                    <div className="side__detail__imdb__box">
                      <div className="imdb__title">Streamvibe</div>
                      <div className="imdb__rating">
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>
                        <i className="ri-star-s-fill"></i>4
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

export default Watch;

import { useRef, useState } from "react";
import HomeBg from "../asses/HomeBg.webp";
import Header from "./Header";

import swiper_img_one from "../assest/swiper__card__one.webp";
import swiper_img_three from "../assest/s__card__three.webp";
import streaming__icon from "../assest/icon_container.webp";
import freeTrialBg from "../assest/freeTrialBg.webp";
import c__img__3 from "../assest/c__img__3.webp";
import c__img__4 from "../assest/c__img__4.webp";
import c__img__5 from "../assest/c__img__5.webp";
import Accordion from "react-bootstrap/Accordion";

import type { Swiper as SwiperCore } from "swiper";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "../stylesheet/Home.css";
import "../stylesheet/all__common.css";
import MainFooter from "./MainFooter";
import { useGSAP } from "@gsap/react";
import gsap, { Power0 } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroBg = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const homePara = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const main__heading = useRef<HTMLDivElement>(null);
  const main__para = useRef<HTMLDivElement>(null);
  const main__headingg = useRef<HTMLDivElement>(null);
  const main__paraa = useRef<HTMLDivElement>(null);
  const main__headinggg = useRef<HTMLDivElement>(null);
  const main__paraaa = useRef<HTMLDivElement>(null);
  const main__headingggg = useRef<HTMLDivElement>(null);
  const main__paraaaa = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const swiperArrow = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  useGSAP(() => {
    gsap.from(".hero", {
      opacity:0,
      y: -1000,
      delay: 2,
      duration: 1,
      repeat: 0,
      yoyo: true,
      zIndex: -10000,
    });
  });

  useGSAP(() => {
    if (!headingRef.current) return;

    // 1. Grab the text
    const h1 = headingRef.current;
    const h1Text = h1.textContent || "";
    const splitText = h1Text.split("");

    // 2. Replace text with spans
    let clutter = "";
    splitText.forEach((char) => {
      clutter += `<span class="a">${char}</span>`;
    });
    h1.innerHTML = clutter;

    // 3. Animate spans with ScrollTrigger
    gsap.from(h1.querySelectorAll(".a"), {
      y: -100,
      opacity: 0,
      stagger: 0.05,
      delay: 0.8,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: h1, // target this heading
        scroller: "body",
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
  });

  useGSAP(
    () => {
      gsap.from(homePara.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 1.5,
        scrollTrigger: {
          trigger: homePara.current,
          start: "top 90%",
          end: "top 70%",
          scrub: true,

        },
      });
    },
    { scope: containerRef }
  );

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(main__para.current, {
      x: -1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: homePara.current,
        // markers:true,
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
    tl.from(main__heading.current, {
      x: 1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: homePara.current,
        start: "top 60%",
        end: "top 10%",
        scrub: true,
      },
    });
  });

  useGSAP(
    () => {
      // safer: select only inside the scope
      const cards = gsap.utils.toArray<HTMLElement>(".swiper__card");

      if (!cards.length) return; // avoid running on empty

      gsap.from(cards, {
        y:1000,
        opacity: 0,
        // rotate: 720,
        duration: 2,
        delay: 1.5,
        stagger: 0.5, // animate one by one
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current, // ✅ use ref directly
          markers:true,
          start: "top 90%",
          end: "top 70%",
          scrub: true,
        },
      });
    },
    { scope: cardRef }
  );

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(main__headingg.current, {
      x: -1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: ".streaming__devices__containers .heading__content",
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
    tl.from(main__paraa.current, {
      x: 1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: ".streaming__devices__containers .heading__content",
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
  });

  useGSAP(() => {
    gsap.from(".streaming__devices__wrap", {
      opacity: 0,
      y: 100,
      duration: 1,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".streaming__devices__wrap",
        scroller: "body",
        start: "top 90%",
        end: "top 70%",
        toggleActions: "play none none reverse",
      },
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(main__paraaa.current, {
      x: -1500,
      duration: 1.5,
      delay: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".faq__accordation",
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
    tl.from(main__headinggg.current, {
      x: 1500,
      duration: 1.5,
      delay: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".faq__accordation",
        start: "top 90%",
        end: "top 70%",
        scrub: true,
      },
    });
  });


  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(main__paraaaa.current, {
      x: -1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: ".main__heading",
        start: "top 60%",
        end: "top 10%",
        scrub: true,
      },
    });
    tl.from(main__headingggg.current, {
      x: 1500,
      duration: 1.5,
      delay: 2,
      scrollTrigger: {
        trigger: ".heading__content",
        start: "top 60%",
        end: "top 10%",
        scrub: true,
      },
    });
  });


  useGSAP(
    () => {
      gsap.from(".pricing__wrap", {
        opacity: 0,
        y: 400,
        duration: 1,
        delay: 1,
        stagger: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 10%",
          // toggleActions: "play none none reverse",
          scrub: true, // use this instead if you want scroll-tied animation
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(() => {
    gsap.from(swiperArrow.current, {
      scrollTrigger: {
        trigger: swiperArrow.current,
        scroller: "body",

        start: "top 60%",
        end: "top 30%",
        scrub: true,
      },
      x: 1000,
      duration: 1,
      delay: 1,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".faq__accordation",
        scroller: "body",
        start: "top 50%",
        end: "top 10%",
        scrub: true,
      },
    });
    tl.from(".faq__accordian__Wrap", {
      opacity: 0,
      delay: 2,
      duration: 2,
      stagger: 1,
      ease: "power3.out",
    });
  });

  return (
    <>
      <section ref={heroBg} className="hero">
        {/* <Header /> */}
      </section>

      <section ref={containerRef} className="Hero__content">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="heroImg__content">
                <div ref={headingRef} className="heroImg__content__heading">
                  The Best Streaming Experience
                </div>
                <div ref={homePara} className="heroImg__content__paragraph">
                  StreamVibe is the best streaming experience for watching your
                  favorite movies and shows on demand, anytime, anywhere. With
                  StreamVibe, you can enjoy a wide variety of content, including
                  the latest blockbusters, classic movies, popular TV shows, and
                  more. You can also create your own watchlists, so you can
                  easily find the content you want to watch.
                </div>

                <div className="mobile__content">
                  StreamVibe is the best streaming experience for watching your
                  favorite movies and shows on demand, anytime, anywhere.
                </div>
                <div className="heroImg__content__btn">
                  <button className="d__btn">
                    <i className="ri-play-large-fill"></i> Start Watching Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="Swiper__wrapper main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-10 col-12">
              <div className="heading__content main__margin__bottom__home">
                <div ref={main__heading} className="main__heading">
                  Explore our wide variety of categories
                </div>
                <div ref={main__para} className="main__parag">
                  Whether you're looking for a comedy to make you laugh, a drama
                  to make you think, or a documentary to learn something new
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-12 flex__heading__one">
              <div
                ref={swiperArrow}
                className="swiper__arrows  main__margin__bottom__home"
              >
                <button className="swiper__arrow  swiper__arrow--prev">
                  <i className="ri-arrow-left-line"></i>
                </button>
                <div className="swiper__pagination"></div>
                <button className="swiper__arrow swiper__arrow--next">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-12">
              <div ref={cardRef} className="main__swiper__Wrap">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation={{
                    prevEl: ".swiper__arrow--prev",
                    nextEl: ".swiper__arrow--next",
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
                      swiper.params.navigation.prevEl = ".swiper__arrow--prev";
                      swiper.params.navigation.nextEl = ".swiper__arrow--next";
                    }
                    if (
                      typeof swiper.params.pagination !== "boolean" &&
                      swiper.params.pagination
                    ) {
                      swiper.params.pagination.el = ".swiper__pagination";
                    }
                  }}
                  slidesPerView={5}
                  spaceBetween={20}
                  autoplay={{ delay: 1500 }}
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                      spaceBetween: 5,
                    },
                    430: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                      pagination: {
                        type: "progressbar",
                      },
                    },
                    767: {
                      slidesPerView: 5,
                      spaceBetween: 10,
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
                        <div className="card__type">Adventure</div>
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
                        <div className="card__type">Comedy</div>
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
                        <div className="card__type">Drama</div>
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
                        <div className="card__type">Horror</div>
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
          </div>
        </div>
      </section>

      <section className="streaming__devices__containers main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="heading__content main__margin__bottom__home">
                <div ref={main__headingg} className="main__heading">
                  We Provide you streaming experience across various devices.
                </div>
                <div ref={main__paraa} className="desktop__sd main__parag">
                  With StreamVibe, you can enjoy your favorite movies and TV
                  shows anytime, anywhere. Our platform is designed to be
                  compatible with a wide range of devices, ensuring that you
                  never miss a moment of entertainment.
                </div>
                <div className="mobile__sd main__parag">
                  With StreamVibe, you can enjoy your favorite movies and TV
                  shows anytime, anywhere.
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">Smartphones</p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">Tablet</p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">Smart TV</p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">Laptops</p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">Gaming Consoles</p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="streaming__devices__wrap">
                <div className="streaming__devices__icon__heading">
                  <img src={streaming__icon} />
                  <p className="device__name">VR Headsets </p>
                </div>
                <div className="streaming__devices__parag">
                  StreamVibe is optimized for both Android and iOS smartphones.
                  Download our app from the Google Play Store or the Apple App
                  Store
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq__accordation main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-8 col-md-9 col-sm-12">
              <div className="heading__content main__margin__bottom__home">
                <div ref={main__headinggg} className="main__heading">
                  Frequently Asked Questions
                </div>
                <div ref={main__paraaa} className="main__parag">
                  Got questions? We've got answers! Check out our FAQ section to
                  find answers to the most common questions about StreamVibe.
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-3 col-sm-12 flex__heading__two">
              <div className="main__margin__bottom__home">
                {" "}
                <button className="d__btn">Ask a Question</button>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">01</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">02</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">03</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">04</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">05</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">06</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">07</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq__accordian__Wrap">
                <Accordion defaultActiveKey="1">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <div className="faq__accordian__header">
                        <div className="faq__num">08</div>
                        <div className="faq__title">What is StreamVibe?</div>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="accor__body">
                        StreamVibe is a streaming service that allows you to
                        watch movies and shows on demand.
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={sectionRef} className="flex__btn pricing main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-10 col-md-9 col-12">
              <div className="heading__content main__margin__bottom__home">
                <div ref={main__headingggg} className="main__heading">
                  Choose the plan that's right for you
                </div>
                <div ref={main__headingggg} className="main__parag">
                  Join StreamVibe and select from our flexible subscription
                  options tailored to suit your viewing preferences. Get ready
                  for non-stop entertainment!
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-12  flex__heading__three">
              <div className="pricing__btn main__margin__bottom__home">
                <button className="price__duration">Monthly</button>
                <button className="price__duration">Yearly</button>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="pricing__wrap">
                <div className="price__heading">Basic Plan</div>
                <div className="main__parag">
                  Enjoy an extensive library of movies and shows, featuring a
                  range of content, including recently released titles.
                </div>
                <div className="pricing__number">
                  $9.99<span className="pricing__duration">/month</span>
                </div>
                <div className="plans__btn">
                  <button className=" d__btn p__btn">Start Free Trial</button>
                  <button className="d__btn">Choose Plan</button>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="pricing__wrap">
                <div className="price__heading">Standard Plan</div>
                <div className="main__parag">
                  Access to a wider selection of movies and shows, including
                  most new releases and exclusive content
                </div>
                <div className="pricing__number">
                  $12.99<span className="pricing__duration">/month</span>
                </div>
                <div className="plans__btn">
                  <button className=" d__btn p__btn">Start Free Trial</button>
                  <button className="d__btn">Choose Plan</button>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="pricing__wrap">
                <div className="price__heading">Premium Plan</div>
                <div className="main__parag">
                  Access to a widest selection of movies and shows, including
                  all new releases and Offline Viewing
                </div>
                <div className="pricing__number">
                  $14.99<span className="pricing__duration">/month</span>
                </div>
                <div className="plans__btn">
                  <button className=" d__btn p__btn">Start Free Trial</button>
                  <button className="d__btn">Choose Plan</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

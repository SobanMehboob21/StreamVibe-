import React, { useRef } from "react";
import "../stylesheet/MainFooter.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const MainFooter = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer__items", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
          // markers: true, 
        },
      });

      gsap.from(".footer__part", {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: ".footer__part",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <>
      <section ref={footerRef} className="footer main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Home</div>
                <ul>
                  <li className="f__links"><a href="#">Categories</a></li>
                  <li className="f__links"><a href="#">Devices</a></li>
                  <li className="f__links"><a href="#">Pricing</a></li>
                  <li className="f__links"><a href="#">FAQ</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Movies</div>
                <ul>
                  <li className="f__links"><a href="#">Genres</a></li>
                  <li className="f__links"><a href="#">Trending</a></li>
                  <li className="f__links"><a href="#">New Release</a></li>
                  <li className="f__links"><a href="#">Popular</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Shows</div>
                <ul>
                  <li className="f__links"><a href="#">Genres</a></li>
                  <li className="f__links"><a href="#">Trending</a></li>
                  <li className="f__links"><a href="#">New Release</a></li>
                  <li className="f__links"><a href="#">Popular</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Support</div>
                <ul>
                  <li className="f__links"><a href="#">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Subscription</div>
                <ul>
                  <li className="f__links"><a href="#">Plans</a></li>
                  <li className="f__links"><a href="#">Features</a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-6">
              <div className="footer__items">
                <div className="footer__heading">Connect With Us</div>
                <ul className="footer__icons">
                  <li className="f__icon"><a href="#"><i className="ri-facebook-circle-fill"></i></a></li>
                  <li className="f__icon"><a href="#"><i className="ri-twitter-fill"></i></a></li>
                  <li className="f__icon"><a href="#"><i className="ri-linkedin-box-fill"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer__part">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-6 col-12">
              <div className="footer__part__left">
                @2023 streamvib, All Rights Reserved
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="footer__part__right">
                <ul>
                  <li><a href="#">Terms of Use</a></li>
                  <li className="f__part__border__item"><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MainFooter;

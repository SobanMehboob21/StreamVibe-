import { useState, useRef } from "react";
import "../stylesheet/Header.css";
import logo from "../assest/logo.webp";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Header = () => {
  const LogoRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const ulRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null); // scope for useGSAP

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.5,zIndex:10000 });

      tl.from(LogoRef.current, {
        x: 500,
        duration: 0.5,
        opacity: 0,
      })
        .from(
          sideRef.current,
          {
            opacity: 0,
            x: -500,
            duration: 0.5,
          },
          "<" // start at same time
        )
        .from(
          ulRef.current,
          {
            opacity: 0,
            y: -500,
            duration: 0.5,
          },
          "<"
        )
        .from(".nav___items", {
          y: -20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
        });
    },
    { scope: containerRef }
  );

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="header" ref={containerRef}>
      <div className="custom-container">
        <div className="row align-items-center">
          <div className="col-lg-4 col-6">
            <div ref={LogoRef} className="header__logo">
              <a href="/">
                <img className="header__logo__img" src={logo} alt="logo" />
              </a>
            </div>
          </div>

          <div className="col-lg-5 d-none d-lg-block">
            <div ref={ulRef} className="header__items">
              <ul>
                <li className="nav___items">
                  <Link to="/">Home</Link>
                </li>
                <li className="nav___items">
                  <Link to="/movies">Movies&Shows</Link>
                </li>
                <li className="nav___items">
                  <Link to="/support">Support</Link>
                </li>
                <li className="nav___items">
                  <Link to="/subscription">Subscriptions</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 d-none d-lg-flex justify-content-end">
            <div ref={sideRef} className="header__buttons">
              <button className="header__icons__btn search__icon">
                <i className="ri-search-line"></i>
              </button>
              <button className="header__icons__btn notification__icon">
                <i className="ri-notification-2-line"></i>
              </button>
            </div>
          </div>

          <div className="col-6 d-flex d-lg-none justify-content-end">
            <button
              className="mobile__menu__btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i className={menuOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile__menu">
            <ul>
              <li>
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/movies" onClick={() => setMenuOpen(false)}>
                  Movies&Shows
                </Link>
              </li>
              <li>
                <Link to="/support" onClick={() => setMenuOpen(false)}>
                  Support
                </Link>
              </li>
              <li>
                <Link to="/subscription" onClick={() => setMenuOpen(false)}>
                  Subscriptions
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Header;

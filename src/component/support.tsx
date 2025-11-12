import React, { useRef, useState } from "react";
import "flag-icons/css/flag-icons.min.css"; // make sure you installed flag-icons
import Accordion from "react-bootstrap/Accordion";
import support__img from "../assest/support__img.webp";
import "../stylesheet/support.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

interface Country {
  code: string;
  dial: string;
}
const countryList: Country[] = [
  { code: "in", dial: "+91" },
  { code: "us", dial: "+1" },
  { code: "gb", dial: "+44" },
  { code: "ca", dial: "+1" },
];

const Support = () => {
  const [selected, setSelected] = useState("in");
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");

  const handleSelect = (country: Country) => {
    setSelected(country.code);
    setPhone(country.dial + " ");
    setOpen(false);
  };

  const contactRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const support__paragRef = useRef<HTMLDivElement>(null);

useGSAP(() => {
  const tl = gsap.timeline();

  // animate the section (contactRef)
  tl.from(contactRef.current, {
    opacity: 0,
    duration: 1.5,
    ease: "power2.out",
  });

  // animate input fields one by one
  tl.from(".support__input__fields", {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out",
  }, "-=0.5"); // start a little before previous finishes for smooth flow

  // animate labels after inputs
  tl.from(".support__labels", {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out",
  }, "-=0.3"); // overlap slightly with inputs
});


  useGSAP(() => {
    gsap.from(titleRef.current, {
      opacity: 0,
      delay: 1,
      duration: 1,
    });
  });
  useGSAP(() => {
    gsap.from(support__paragRef.current, {
      opacity: 0,
      delay: 1.5,
      duration: 1.5,
    });
  });
  useGSAP(() => {
    gsap.from(imgRef.current, {
      opacity: 0,
      delay: 2,
      duration: 2,
    });
  });


   useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".main__parag",
        scroller: "body",
       
        start: "top 90%",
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
      <section className="support__wrap main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-5 col-12">
              <div className="support__descr">
                <div ref={titleRef} className="support__Title">
                  Welcome to our support page!
                </div>
                <div ref={support__paragRef} className="support__parag">
                  We're here to help you with any problems you may be having
                  with our product.
                </div>
                <div ref={imgRef} className="support__descr__img">
                  <img src={support__img} />
                </div>
              </div>
            </div>
            <div
              ref={contactRef}
              className="col-lg-7 col-12 support__form__border"
            >
              <div className="row">
                <div className="col-lg-6">
                  <div className="input__fields">
                    <label className="support__labels">First Name</label>
                    <input
                      className="support__input__fields"
                      type="text"
                      name="name"
                      placeholder="Enter your First Name"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="input__fields">
                    <label className="support__labels">Last Name</label>
                    <input
                      className="support__input__fields"
                      type="text"
                      name="last name"
                      placeholder="Enter your Last Name"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="input__fields">
                    <label className="support__labels">Email</label>
                    <input
                      className="support__input__fields"
                      type="email"
                      name="email"
                      placeholder="Enter Your Email"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <label className="support__labels__phone support__labels">Phone Number</label>
                  <div className="row">
                    <div className="col-lg-2 col-2">
                      <div
                        className="select__country"
                        style={{ position: "relative" }}
                      >
                        <div className="dropdown">
                          <button
                            className="dropdown-btn  "
                            onClick={() => setOpen(!open)}
                          >
                            <span className={`fi fi-${selected}`}></span>
                            <span className="arrow">
                              <i className="ri-arrow-down-s-line"></i>
                            </span>
                          </button>

                          {open && (
                            <div
                              className="dropdown-content"
                              style={{
                                position: "absolute",
                                top: "100%",
                                left: 0,
                                zIndex: 999,
                                background: "#fff",
                                border: "1px solid #ccc",
                                width: "100%",
                              }}
                            >
                              {countryList.map((country: Country) => (
                                <div
                                  key={country.code}
                                  className="dropdown-item"
                                  onClick={() => handleSelect(country)}
                                  style={{ cursor: "pointer", padding: "5px" }}
                                >
                                  <span
                                    className={`fi fi-${country.code}`}
                                  ></span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-10 col-10">
                      <div className="input__fields">
                        <input
                          className="support__input__fields"
                          name="phone"
                          type="number"
                          placeholder="Enter Phone Number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="input__fields">
                    <label className="support__labels">Message</label>
                    <textarea
                      className="support__input__fields"
                      id="text__area"
                      name="message"
                      placeholder="Enter your Message"
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="row">
                  <div className="col-lg-6 col-12">
                    <div className="submit__form">
                      <div className="check__policy">
                        <div className="check__it"> </div>

                        <div className="policy__text">
                          <input
                            className="support__input__fields"
                            type="checkbox"
                          />
                          <div className="terms__Text">
                            I agree with Terms of Use and Privacy Policy
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12">
                    <div className="submit__btn">
                      <button className="d__btn">Send Message</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex__btn faq__accordation main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-8 col-md-9 col-sm-12">
              <div className="heading__content main__margin__bottom__home">
                <div className="main__heading">Frequently Asked Questions</div>
                <div className="main__parag">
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
    </>
  );
};

export default Support;

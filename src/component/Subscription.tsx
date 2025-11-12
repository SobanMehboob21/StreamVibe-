import React, { useRef } from "react";

import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";

import "../stylesheet/Subscription.css";
import "../stylesheet/all__common.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const Subscription = () => {
  const subHeading = useRef<HTMLDivElement>(null);
  const subPara = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".pricing__wrap", {
      opacity: 0,
      x: 200,
      duration: 1.5,
      stagger: 0.5,
      ease: "power2.out",
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: subHeading.current, 
        scroller: "body",
        start: "top 60%",
        end: "top 50%",
        scrub: true,
      },
    });

    tl.from(subHeading.current, {
      opacity: 0,
      duration: 1,
    });
    tl.from(subPara.current, {
      opacity: 0,
      duration: 1.5,
    });
  });

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".plans__table__Wrap",
        scroller: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 3,
      },
    });

    tl.from(".plans__table__Wrap", {
      opacity: 0,
      duration: 1,
    })
      .from(
        ".plans__table__head",
        {
          opacity: 0,
          duration: 1,
        },
        "+=0.5"
      ) // 👈 small gap after wrap
      .from(
        ".plans__table__data",
        {
          opacity: 0,
          duration: 1,
          stagger: 0.3, // 👈 each td animates one by one
        },
        "+=0.5"
      ); // 👈 small gap after heading
  });

  return (
    <>
      <section className="subscription main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-10 col-md-9 col-12">
              <div className="heading__content main__margin__bottom__home">
                <div className="main__heading">
                  Choose the plan that's right for you
                </div>
                <div className="main__parag">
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

            <div className="col-lg-4">
              <div className="pricing__wrap">
                <div className="price__heading">Basic Plan</div>
                <div className="pricing__parag">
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
            <div className="col-lg-4">
              <div className="pricing__wrap">
                <div className="price__heading">Standard Plan</div>
                <div className="pricing__parag">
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
            <div className="col-lg-4">
              <div className="pricing__wrap">
                <div className="price__heading">Premium Plan</div>
                <div className="pricing__parag">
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

      <section className="choose__plans">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="heading__wrap main__margin__bottom">
                <div className="heading__content">
                  <div ref={subHeading} className="main__heading">
                    Compare our plans and find the right one for you
                  </div>
                  <div ref={subPara} className="main__parag">
                    StreamVibe offers three different plans to fit your needs:
                    Basic, Standard, and Premium. Compare the features of each
                    plan and choose the one that's right for you.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="choose__plans__table">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="plans__table__Wrap">
                <table>
                  <tr className="table__head__Row">
                    <th className="plans__table__head">Features</th>
                    <th className="plans__table__head">Basic</th>
                    <th className="plans__table__head">
                      Standard{" "}
                      <span className="plans__table__head__tag">Popular</span>
                    </th>
                    <th className="plans__table__head">Premium</th>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Price</td>
                    <td className="plans__table__data">$9.99/Month</td>
                    <td className="plans__table__data">$12.99/Month</td>
                    <td className="plans__table__data">$14.99/Month</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Content</td>
                    <td className="plans__table__data">
                      Access to a wide selection of movies and shows, including
                      some new releases.
                    </td>
                    <td className="plans__table__data">
                      Access to a wider selection of movies and shows, including
                      most new releases and exclusive content
                    </td>
                    <td className="plans__table__data">
                      Access to a widest selection of movies and shows,
                      including all new releases and Offline Viewing
                    </td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Devices</td>
                    <td className="plans__table__data">
                      Watch on one device simultaneously
                    </td>
                    <td className="plans__table__data">
                      Watch on Two device simultaneously
                    </td>
                    <td className="plans__table__data">
                      Watch on Four device simultaneously
                    </td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Free Trail</td>
                    <td className="plans__table__data">7 Days</td>
                    <td className="plans__table__data">7 Days</td>
                    <td className="plans__table__data">7 Days</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Free Trail</td>
                    <td className="plans__table__data">7 Days</td>
                    <td className="plans__table__data">7 Days</td>
                    <td className="plans__table__data">7 Days</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Cancel Anytime</td>
                    <td className="plans__table__data">Yes</td>
                    <td className="plans__table__data">Yes</td>
                    <td className="plans__table__data">Yes</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">HDR</td>
                    <td className="plans__table__data">No</td>
                    <td className="plans__table__data">Yes</td>
                    <td className="plans__table__data">Yes</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Dolby Atmos</td>
                    <td className="plans__table__data">No</td>
                    <td className="plans__table__data">Yes</td>
                    <td className="plans__table__data">Yes</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Ad - Free</td>
                    <td className="plans__table__data">No</td>
                    <td className="plans__table__data">Yes</td>
                    <td className="plans__table__data">Yes</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Offline Viewing</td>
                    <td className="plans__table__data">No</td>
                    <td className="plans__table__data">
                      Yes, for select titles.
                    </td>
                    <td className="plans__table__data">Yes, for all titles.</td>
                  </tr>
                  <tr>
                    <td className="plans__table__data">Family Sharing</td>
                    <td className="plans__table__data">No</td>
                    <td className="plans__table__data">
                      Yes, up to 5 family members.
                    </td>
                    <td className="plans__table__data">
                      Yes, up to 6 family members.
                    </td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sub__table__respo">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <Tabs
                defaultActiveKey="profile"
                id="uncontrolled-tab-example"
                className="mb-3 table__tab"
              >
                <Tab eventKey=" Basic" title=" Basic">
                  <div className="tab__body">
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Price</p>
                        <p className="tab__content__parag">$12.99/Month</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Free Trail</p>
                        <p className="tab__content__parag">7 Days</p>
                      </div>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Content</p>
                      <p className="tab__content__parag">
                        Access to a wider selection of movies and shows,
                        including most new releases and exclusive content
                      </p>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Devices</p>
                      <p className="tab__content__parag">
                        Watch on Two device simultaneously
                      </p>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Cancel Anytime</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">HDR</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Dolby Atmos</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Ad - Free</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Offline Viewing</p>
                        <p className="tab__content__parag">
                          Yes, for select titles.
                        </p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Family Sharing</p>
                        <p className="tab__content__parag">5 family members.</p>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="Standard" title="Standard">
                  <div className="tab__body">
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Price</p>
                        <p className="tab__content__parag">$14.99/Month</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Free Trail</p>
                        <p className="tab__content__parag">10 Days</p>
                      </div>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Content</p>
                      <p className="tab__content__parag">
                        Access to a wider selection of movies and shows,
                        including most new releases and exclusive content
                      </p>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Devices</p>
                      <p className="tab__content__parag">
                        Watch on Two device simultaneously
                      </p>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Cancel Anytime</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">HDR</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Dolby Atmos</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Ad - Free</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Offline Viewing</p>
                        <p className="tab__content__parag">
                          Yes, for select titles.
                        </p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Family Sharing</p>
                        <p className="tab__content__parag">8 family members.</p>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="Premium" title="Premium">
                  <div className="tab__body">
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Price</p>
                        <p className="tab__content__parag">$18.99/Month</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Free Trail</p>
                        <p className="tab__content__parag">14 Days</p>
                      </div>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Content</p>
                      <p className="tab__content__parag">
                        Access to a wider selection of movies and shows,
                        including most new releases and exclusive content
                      </p>
                    </div>
                    <div className="tab__wrap tab__margin">
                      <p className="tab__content__heading">Devices</p>
                      <p className="tab__content__parag">
                        Watch on five device simultaneously
                      </p>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Cancel Anytime</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">HDR</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Dolby Atmos</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Ad - Free</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                    </div>
                    <div className="tab__first__line tab__margin">
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Offline Viewing</p>
                        <p className="tab__content__parag">Yes</p>
                      </div>
                      <div className="tab__wrap">
                        <p className="tab__content__heading">Family Sharing</p>
                        <p className="tab__content__parag">
                          10 family members.
                        </p>
                      </div>
                    </div>
                  </div>
                </Tab>
              </Tabs>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Subscription;

import freeTrialBg from "../assest/freeTrialBg.webp";
import ft__respo__img from "../assest/fT__respo.webp";
import "../stylesheet/FreeTrial.css";

import React from "react";

const FreeTrial = () => {
  return (
    <>
      <section className="common__heading freeTrial main__padding">
        <div className="custom-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="heading__wrap free__Trial__img">
                <img className="ft__image" src={freeTrialBg} />
                 <img className="ft__image__respo" src={ft__respo__img} />
                <div className="freeTrial__content">
                  <div className="heading__content">
                    <div className="main__heading">
                      Start your free trial today!
                    </div>
                    <div className="main__parag">
                      This is a clear and concise call to action that encourages
                      users to sign up for a free trial of StreamVibe.
                    </div>
                  </div>
                  <div className="ft__btn">
                    <button className="d__btn">Free Trial</button>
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

export default FreeTrial;

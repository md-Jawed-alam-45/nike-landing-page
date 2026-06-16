import React from "react";

const LeftContent = () => {
  return (
    <div className="left-content">
      <h1>
        YOUR FEET <br /> DESERVE <br /> THE BEST
      </h1>

      <p className="about">
        Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit. <br />Dicta corrupti
        libero <br /> aspernatur magnam  facilis alias.
      </p>

      <div className="btn">
        <button className="shop">Shop Now</button>
        <button className="transparent">Category</button>
      </div>
      <p className="availability">Also Available On</p>
      <div className="flip-amaz">
        <img className="flipkart " src="/images/flipkart.png" alt="" />
        <img className="amazon " src="/images/amazon.png" alt="" />
      </div>
    </div>
  );
};

export default LeftContent;

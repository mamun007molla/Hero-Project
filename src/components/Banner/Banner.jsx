import React from "react";
import google from "../../assets/fi_16076057.png";
import appstore from "../../assets/fi_5977575.png";
import hero from "../../assets/hero.png";
import fact from "../../assets/Facts.png";
const Banner = () => {
    
  return (
    <div className="hero bg-base-200 ">
      <div className="hero-content text-center">
        <div className="w-full space-y-4">
          <h1 className="text-5xl font-bold">
            We Build <br />
            <span className="text-[#9F62F2]">Productive</span> Apps
          </h1>
          <p className="text-[#627382]">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="space-x-2">
            <a href="https://play.google.com/store/games?hl=en&pli=1" target="blank" className="btn ">
              <img src={google} alt="" />
              Google Play
            </a>
            <a href="https://www.apple.com/app-store/" target="blank"  className="btn ">
              <img src={appstore} alt="" />
              App Store
            </a>
          </div>
          <div>
            <img className="w-2/3 mx-auto" src={hero} alt="" />
            <img className="" src={fact} alt="" />
          </div>
          <div className="w-4xl">
            
          </div>
          
        </div>
        
      </div>
      
      
    </div>
  );
};

export default Banner;

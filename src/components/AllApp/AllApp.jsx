import React from "react";
import appcard from "../../assets/fi_9131795.png";
import Ratcard from "../../assets/fi_1828884.png";
import { Link } from "react-router";
const AllApp = ({d}) => {
  
  return (
    <>
      <Link to={`/appDetail/${d.id}`}>
      <div className="card bg-base-100  shadow-sm space-y-3 flex flex-col h-full">
              <figure className="flex-1">
                <img
                  src={d.image}
                  alt="Shoes"
                />
              </figure>
              <div className="">
                <h2 className="card-title">{d.title}</h2>
      
                <div className="flex justify-between mt-3">
                  <div className="badge bg-[#F1F5E8] font-bold text-[#00D390]">
                    <img src={appcard} alt="" />
                    +{d.downloads/1000000}M
                  </div>
                  <div className="badge bg-[#FFF0E1] text-[#FF8811]">
                    <img src={Ratcard} alt="" />{d.ratingAvg}
                  </div>
                </div>
              </div>
            </div>
             
      </Link>
      
      
    </>
  );
};

export default AllApp;

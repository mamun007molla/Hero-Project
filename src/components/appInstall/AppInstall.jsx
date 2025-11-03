import React from 'react';
import appcard from "../../assets/fi_9131795.png";
import Ratcard from "../../assets/fi_1828884.png";

const AppInstall = ({a}) => {
    const {title,size,downloads,image,ratingAvg}=a
    
    return (
        <div className="card card-side bg-base-100 shadow-sm m-3">
      <figure>
        <img
          className="w-[100px] h-[100px]"
          src={image}
          alt="Movie"
        />
      </figure>
      <div className="card-body">
        <div>
          <h2 className="card-title">{title}</h2>
          <div className="flex gap-5 mt-3">
            <div className="badge bg-[#F1F5E8] font-bold text-[#00D390]">
              <img src={appcard} alt="" />
              +{downloads/1000000}M
            </div>
            <div className="badge bg-[#FFF0E1] text-[#FF8811]">
              <img src={Ratcard} alt="" />{ratingAvg}
            </div>
            <div>
              <h1>{size}MB</h1>
            </div>
          </div>
        </div>
        <div className="card-actions justify-end items-center">
          <button className="btn btn-primary border-none bg-[#00D390]">Uninstall</button>
        </div>
      </div>
    </div>
    );
};

export default AppInstall;
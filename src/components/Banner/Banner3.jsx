import React from "react";
import tik from "../../assets/teenyicons_down-solid.png";

const Banner3 = ({app,sort,setSort,setApp}) => {
  
  const handleSort=(type)=>{
    setSort(type)
    if (type==="Size"){
      const sorted=[...app].sort((a,b)=>a.size-b.size)
      setApp(sorted)
    }
    if (type==='Rating'){
      const sorted=[...app].sort((a,b)=>a.ratingAvg-b.ratingAvg)
      setApp(sorted)
    }
  }
  return (
    <>
      <div className="hero bg-base-200">
        <div className="hero-content text-center">
          <div className="p-20">
            <h1 className="text-5xl font-bold text-[#001931]">
              Your Installed Apps
            </h1>
            <p className="py-6 text-[#627382] font-normal">
              Explore All Trending Apps on the Market developed by us
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-between p-3">
        <h2 className="text-[#001931] font-semibold text-2xl">{app.length} App Found</h2>
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn m-1 text-[#627382]">
            Sort By {sort?sort:""} <img src={tik} alt="" />
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a onClick={()=>handleSort('Size')}>Size</a>
            </li>
            <li>
              <a onClick={()=>handleSort('Rating')}>Rating</a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Banner3;

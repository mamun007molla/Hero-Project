import React from "react";
import { useParams, useLoaderData } from "react-router";
import dn from "../../assets/fi_18110198.png";
import st from "../../assets/fi_1828884 (1).png";
import like from "../../assets/fi_17817684.png";
import { addToDb, getStoreApp } from "../../utility/addToDb";
import { useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)
const AppDetail = () => {
  const [install, setInstall] = useState(false);
  const { id } = useParams();
  const data = useLoaderData();
  const singleData = data.find((d) => d.id === parseInt(id));
  const {
    image,
    title,
    companyName,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = singleData;
  const getData = getStoreApp();
  const handleInstallApp = (id) => {
    MySwal.fire({
  title:"Good Job",
  text:'You installed the App',
  icon:"success"
});
    addToDb(id);
    if (!getData.includes(id)) {
      setInstall(!install);
    }
  };

  return (
    <div className="bg-base-200">
      <div className="flex gap-8 items-center bg-base-200">
        <div>
          <img className="w-[450px]" src={image} alt="" />
        </div>
        <div className="flex flex-col items-start">
          <div className="p-3 mb-5 text-left">
            <h1 className="text-4xl font-bold text-[#001931]">{title}</h1>
            <p className="font-bold text-gray-300">
              Developed by:{" "}
              <span className="text-[#632EE3]">{companyName}</span>{" "}
            </p>
          </div>
          <div className="border-t border-gray-200"></div>
          <div className="flex gap-10 mb-5">
            <div className="flex flex-col items-center">
              <img className="w-15" src={dn} alt="" />
              <h3 className="text-gray-300">Downloads</h3>
              <h1 className="text-[#001931] text-4xl font-extrabold">
                {downloads / 1000000}M
              </h1>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-15" src={st} alt="" />
              <h3 className="text-gray-300">Average Ratings</h3>
              <h1 className="text-[#001936] font-extrabold text-4xl">
                {ratingAvg}
              </h1>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-15" src={like} alt="" />
              <h3 className="text-gray-300">Total Reviews</h3>
              <h1 className="text-4xl text-[#001936] font-extrabold">
                {reviews / 1000}k
              </h1>
            </div>
          </div>
          <button
            disabled={install}
            onClick={() => handleInstallApp(id)}
            className="btn bg-[#00D390] "
          >
            {install ? "Installed" : `Install Now (${size}MB)`}
          </button>
        </div>
      </div>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart
          layout="vertical"
            data={ratings}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis  type="number" />
            <YAxis dataKey="name" type="category"/>
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#FF8811" radius={[0, 5, 5, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="text-left font-bold text-2xl">Description</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </div>
  );
};

export default AppDetail;

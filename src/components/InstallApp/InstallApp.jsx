import React from "react";

import {useLoaderData} from 'react-router'
import { useEffect } from "react";
import { getStoreApp } from "../../utility/addToDb";

import AppInstall from "../appInstall/AppInstall";
const InstallApp = ({app,setApp}) => {
  
  const data=useLoaderData()
  useEffect(()=>{
    const storeAppData=getStoreApp();
    const converted=storeAppData.map(id=>parseInt(id))
    const filterdata=data.filter(app=>converted.includes(app.id))
    setApp(filterdata)
  },[])
  return (
   <div className="space-y-4">
    {app.map(a=> <AppInstall a={a}  setApp={setApp}/>)}
   </div>
  );
};

export default InstallApp;

import React from 'react';
import Banner3 from '../../components/Banner/Banner3';
import AllApp from '../../components/AllApp/AllApp';
import InstallApp from '../../components/InstallApp/InstallApp';
import { useState } from "react";
const Installation = () => {
    const [app, setApp] = useState([]);
    const [sort,setSort]=useState('')
    return (
        <div className='bg-base-200'>
            <Banner3 app={app} setApp={setApp} sort={sort} setSort={setSort}/>
            <InstallApp app={app} setApp={setApp}/>
        </div>
    );
};

export default Installation;
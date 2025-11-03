import React from 'react';
import Banner2 from '../../components/Banner/Banner2';
import AllApp from '../../components/AllApp/AllApp';
import { useLoaderData } from 'react-router';
import { useState } from 'react';

const Apps = () => {
    const [searchApp,setSearchApp]=useState('')
    
    const data=useLoaderData()
    const filterApp=data.filter(app=>app.title.toLowerCase().includes(searchApp.toLowerCase()))
    
    return (
        <div className='bg-base-200'>
            <Banner2 filterApp={filterApp} searchApp={searchApp} setSearchApp={setSearchApp}/>
            {filterApp.length>0? <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {filterApp.map(d=> <AllApp key={d.id} d={d} searchApp={searchApp}/>)}
           </div>:(
        <div className='text-6xl font-extrabold text-red-500 p-10 m-10'>
          App not found
        </div>
      )}
           
        </div>
    );
};

export default Apps;
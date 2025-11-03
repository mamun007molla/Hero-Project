
import Banner from '../../components/Banner/Banner';
import TrendingApp from '../../components/TrendingApp/TrendingApp';
import { useLoaderData, useNavigate } from 'react-router';
import Title from '../../components/Banner/Title';

const Home = () => {
    const data=useLoaderData()
    
    const newData=data.slice(0,8)
    const navigate=useNavigate()
    return (
        <div className='bg-base-200'>
            <Banner/>
            <Title/>
           <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {newData.map(d=> <TrendingApp key={d.id} d={d}/>)}
           </div>
            <button className="btn btn-primary mb-4 mt-4" onClick={()=>navigate('/apps')}>Show All</button>
        </div>
    );
};

export default Home;
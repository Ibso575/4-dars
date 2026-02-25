import React from 'react';
import { useState,useEffect } from 'react';


function Clock(){
    let [time,settime] = useState(new Date());

    useEffect(() => {
        let soat = setInterval(() => {
            settime(new Date());
        },1000);

        return () => clearInterval(soat);
    },[]);

   return (
        <div className='clock-wrapper w-[150px] text-center rounded-md py-[20px] px-[20px] bg-blue-400'>
            <h1 className='clock font-bold text-white'>{time.toLocaleTimeString()}</h1>
        </div>
    );
}
    
export default Clock;

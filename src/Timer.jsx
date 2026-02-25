import React from 'react';
import { useState,useEffect } from 'react';


function Sekundnomer(){
    let [seconds,setSecond] = useState(0);

    useEffect(() => {
        let soat = setInterval(() => {
            setSecond(item=>item+1) 
        },1000);

        return () => clearInterval(soat);
    },[]);

   return (
        <div className='clock-wrapper w-[150px] text-center rounded-md py-[20px] px-[20px] bg-blue-400'>
            <h1 className='clock font-bold text-white'>{seconds } sekund</h1>
        </div>
    );
}
    
export default Sekundnomer;

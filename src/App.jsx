import React, { useEffect, useState } from 'react';
import Clock from './clock';
import Sekundnomer from './Timer';

const App = () => {
  const [products,setproducts] = useState([])
  
  useEffect(() =>{
   async function getproducts(){
     let res =await fetch("https://dummyjson.com/products?limit=5");
     let data = await res.json();
    
     console.log(data.products)
     
     setproducts(data.products);
    }
    getproducts()
  },[])
  

  return (
    <>
    
    <div className='space-y-[20px]'>
      {products.map((item)=>(
        <h1 className='px-[10px] py-[10px] rounded-[10px] bg-green-300' key={item.id}>{item.title}{item.id}</h1>
      ))}
      <Clock/>
      <Sekundnomer/>
    </div>
    </>
  );
}

export default App;

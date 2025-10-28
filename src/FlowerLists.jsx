
import useFetch from './Fetch';
import Flower1 from './Flower1';
// import { useState,useEffect } from 'react';

function FlowerLists() {
   const [lists,error]=useFetch('http://localhost:3000/lists')
    function handleDelete(id) {
        const Remove= lists.filter((remove)=>remove.id !==id) 
        setlists(Remove)  
    }

    if(!lists){
        return <>
        {!error && <p>Loading......</p>}
        {error && <p>{error}</p>}
        
         </>
  }
   
   
  return (
    <>
        {lists.map(
        (flowerr)=>
            <Flower1  
            key={flowerr.id}
            img={flowerr.img}
            name={flowerr.name}
            price={flowerr.price}
            delete={handleDelete}
            id={flowerr.id}
            />

    )}
    
      
    </>
  )
}

export default FlowerLists;

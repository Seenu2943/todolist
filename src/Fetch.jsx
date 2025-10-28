 import { useState,useEffect } from "react";

const useFetch = (url)=>{
    const [lists,setlists] = useState();
    const [error,setError] =useState();
      
    useEffect(()=> {
        setTimeout(()=>{
        fetch(url)
        .then(response =>{
          if(!response.ok){
            throw Error("fetch did not retrive data");
          }

            console.log(response);
            return response.json()
        })
        .then(data => setlists(data))
        .catch((error)=>{
          console.log(error.message);
          setError(error.message)
        })
        },2000)
    
  },[]);
  return [lists,error]
    
}
export default useFetch;
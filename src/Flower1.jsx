
import { useEffect, useState } from 'react'
import './index.css'
function Flower1(props) {
  const [purchsed,setPurchased]=useState(false);



  function sold(discount){
    console.log("Purchased with ",discount,"%" );
    setPurchased(true)
  }
  return (
    <>
    
   
        <div className="cards">
            <img src={props.img} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick={()=>sold(30)}>BuyNow</button>
            <button onClick={()=>props.delete(props.id)}>Delete</button>
            <p>{purchsed?"AlreadyPurchased":" get it Now"}</p>
      
        </div>
        {/* <button onClick={()=>setDummy(true)}>dummy</button> */}
        
        


   
    </>
  )
}

export default Flower1

import { useState } from "react"

export default function Batsman(){
    const [runs,setruns]=useState(0);
    const [sixes,setSixs]=useState(0);
    const[fours,setFours]=useState(0);

     const handleSingle=() =>{
        const updatedRuns=runs+1;
        setruns(updatedRuns);
    }
    const handleFour=()=>{
        const updatedRuns=runs+4;
        const updatedFour=fours+1;
        setFours(updatedFour)
        setruns(updatedRuns);
    }
    const handleSix=() =>{
        const updatedRuns=runs+6;
        const updateSixs= sixes+1;
        setSixs(updateSixs);
        // setSixs(updateSixs);
        setruns(updatedRuns);
    }
 return(
    <div>
         <h3>player:Bangla Batsman</h3>
         <p>six:{sixes}</p>
         <p>four:{fours}</p>
         {
            runs>50 && <p>Your Score is 50 </p>
         }
         <h1>Score:{ runs}</h1>
         <button onClick={handleSingle}>singles</button>
         <button onClick={handleFour}>four</button>
         <button onClick={handleSix}>six</button>
    </div>
 )
}
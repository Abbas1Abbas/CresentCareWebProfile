"use client"

import Image from "next/image";
import { topHeaderOffer } from "./HeaderData"
import { useState } from "react";


const TopHeader = () => {
    const [showTop, setShowTop] = useState(true);

    return <div style={{display: showTop?"flex":"none"}} className="topHeaderDiv">
        <span>{topHeaderOffer}</span>
        <span onClick={()=>setShowTop((prev)=>!prev)}><Image src={'/cross.png'} width={15} height={15} alt="Cross Image" /></span>
    </div>

}

export default TopHeader
"use client";

import { useState } from 'react'
import {howWorksData,howWorksImages} from './HowItWorkData'
import Image from 'next/image';
const HowItWork = () => {

    const [current, setCurrent] = useState(0);

    return (
        <div>
            <div className='howItWorkHdg'>
                <div>Simple Setup</div>
                <div>Seamless Use</div>
            </div>
            <div className='howItWorkMain'>
                <div><Image className={`${ current === 0 ? "mobileImg" : "laptopImg"}`} src={howWorksImages[current].imageUrl} width={howWorksImages[current].width} alt={howWorksData[current]} height={howWorksImages[current].height} /></div>
                <div>
                    <div className='gridBox'>
                        {howWorksData.map((howWorkStepData, idx) => <div onClick={()=>setCurrent(idx)} className={`${current===idx?"activeStep":"normalStep"}`} key={idx}>{howWorkStepData}</div>)}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HowItWork
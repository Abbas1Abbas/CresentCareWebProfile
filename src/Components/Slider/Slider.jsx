"use client"

import SliderCard from './SliderCard'
import { useEffect, useState } from 'react'
import { sliderData } from './SliderData'
import Pagination from './Pagination'
import './Slider.css'

const Slider = () => {

    const [autoSlideSec, setAutoSlideSec] = useState(4);
    const [activeIndex, setActiveIndex] = useState(1);

    useEffect(()=>{
        setAutoSlideSec(0);
        setInterval(()=>{
            setAutoSlideSec(4);
        },1000);
    },[activeIndex]);

    useEffect(()=>{
        setInterval(()=>{
            setActiveIndex((prev)=>prev===4?1:prev+1)
        },autoSlideSec * 1000);
    },[]);



    return (
        <div className='sliderMain'>
            <div className='mainSliderDiv'>
                {sliderData.map(({id, title, img, btnText})=>{
                    return <SliderCard
                        activeIndex={activeIndex}
                        key={id}
                        id={id}
                        title={title}
                        img={img}
                        btnText={btnText}
                    />
                })}
            </div>
            <Pagination activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </div>
    )
}

export default Slider
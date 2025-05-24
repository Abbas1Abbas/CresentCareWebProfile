"use client"

import CardSlide from "./CardSlide"
import { cardSliderData } from './CardSlideData'
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import './CardSlider.css'

const CardSlider = () => {

    const [index, setIndex] = useState(0);
    const [cardSlidesData, setCardSlidesData] = useState(cardSliderData);
    const slideWidth = `translateX(calc( -${(index) * 100}% - ${20 * (index)}px - 20px ))`;

    const handleForward = () => {
        setIndex((prev)=>prev!==0?prev+1:1);
        index%3===0 && setCardSlidesData((prev)=>[ ...prev,  ...prev.map((item) => ({ ...item, id: item.id + prev.length  })) ])
    }


    return (
        <div className="cardSliderDiv">
            {cardSlidesData.map((cardSlideData, idx)=>{
                return <CardSlide
                idx={idx}
                slideWidth={slideWidth}
                imageUrl = {cardSlideData.Image}
                title = {cardSlideData.title}
                description = {cardSlideData.description}
                btnTxt = {cardSlideData.btnTxt}
                key={cardSlideData.id}
                />
            })}
            <div className="arrowRgt">
                <ArrowRight onClick={handleForward} />
            </div>
        </div>
    )
}

export default CardSlider
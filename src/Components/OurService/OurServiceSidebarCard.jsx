"use client";

import Image from "next/image";
import { Hospital, FlaskConical } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const OurServiceSidebarCard = ({ setOurActiveService, id, isActive, title, icon }) => {
    const [translateY, setTranslateY] = useState(0);
    const [index, setIndex] = useState(0);
    

    useEffect(() => {
        const cards = document.querySelectorAll(".ourServiceCard");

        const handleScroll = () => {
            const scrollTop = window.scrollY;
            let cardHeight = window.getComputedStyle(cards[0]).height;
            cardHeight = cardHeight.replace("px", "");
            cardHeight = parseInt(cardHeight);
            let heroWrapperHeight = window.getComputedStyle(document.querySelector('.heroWrapper')).height.replace("px", "");
            let ourServiceDivHeight = window.getComputedStyle(document.querySelector('.ourServiceDiv')).height.replace("px", "");
            let aboutUsSectionHeight = window.getComputedStyle(document.querySelector('.aboutUsSection')).height.replace("px", "");
            const startingPoint = parseInt(heroWrapperHeight) + parseInt(ourServiceDivHeight) + parseInt(aboutUsSectionHeight);
            const heightMainDiv = 3.5;
            const marginAndTop = 230;
            const CardPixel = ((window.innerHeight * heightMainDiv) - marginAndTop) / 5.5;

            const handleSlideView = (showSlide) => {
                const visibleCard = Math.floor(Math.floor(window.innerHeight - 150) / cardHeight);
                if(showSlide < visibleCard) return;
                else if(showSlide > visibleCard) setTranslateY((showSlide - visibleCard) * 100);
            }

            if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel)){
                setIndex(1);
                handleSlideView(1);
                setOurActiveService(1);
            }else if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel * 2)){
                setIndex(2);
                handleSlideView(2);
                setOurActiveService(2);
            }else if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel * 3)){
                setIndex(3);
                handleSlideView(3);
                setOurActiveService(3);
            }else if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel * 4)){
                setIndex(4);
                handleSlideView(4);
                setOurActiveService(4);
            }else if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel * 5)){
                setIndex(5);
                handleSlideView(5);
                setOurActiveService(5);
            }else if(scrollTop >= startingPoint && scrollTop < startingPoint + (CardPixel * 6)){
                setIndex(6);
                handleSlideView(6);
                setOurActiveService(6);
            }else{
                setIndex(0);
                setTranslateY(0);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const renderIcon = () => {
        if (icon === "lucide-FlaskConical") return <FlaskConical className="w-FlaskConical" />;
        return <Image src={icon} alt={title} width={45} height={45} />;
    };

    return (
        <div
            onClick={() => setOurActiveService(id)}
            className={`ourServiceCard ${isActive ? "active" : ""}`}
            style={{ transform: `translateY(-${translateY}px)`, transition: "transform 0.3s ease-in-out", cursor: "pointer", }}
        >
            {renderIcon()}
            <div className="text-sm font-medium">{title}</div>
        </div>
    );
};

export default OurServiceSidebarCard;

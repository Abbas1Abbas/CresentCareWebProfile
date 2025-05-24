"use client";

import { useEffect, useState } from "react";
import { services, images } from "./OurServiceContent";
import Image from "next/image";
import "./OurService.css";

const OurService = () => {
    const [startMovingFirst, setStartMovingFirst] = useState(false);
    const [startMovingSecond, setStartMovingSecond] = useState(false);
    const [firstGroupLastScroll, setFirstGroupLastScroll] = useState(null);
    const [scrollVal, setScrollVal] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = Math.floor(window.scrollY);
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percent = Math.floor((scrollY / docHeight) * 100);
            setScrollVal(percent);
    
            const aboutUsSection = document.querySelector('.aboutUsSection');
            const heroWrapper = document.querySelector('.heroWrapper');
            const ourServiceEl = document.querySelector('.ourServiceDiv');

            const totalHeight = aboutUsSection.offsetHeight + heroWrapper.offsetHeight;
            const ourServiceHeight = ourServiceEl.offsetHeight;

            const firstStart = Math.floor(totalHeight);
            const firstEnd = Math.floor(totalHeight+ourServiceHeight);

            if (scrollY >= firstStart && scrollY < firstEnd) {
                setStartMovingFirst(true);
                setStartMovingSecond(false);
            }
            else if (scrollY >= firstEnd) setStartMovingSecond(true)
            else {
                setStartMovingFirst(false);
                setStartMovingSecond(false);
            }

            if (scrollY >= firstEnd && firstGroupLastScroll === null) setFirstGroupLastScroll(percent);
            if (scrollY < firstEnd && firstGroupLastScroll !== null) setFirstGroupLastScroll(null);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const getDynamicPosition = (name, direction, positionCalc, initalVal) => {
        const firstGroup = ["Doctor Online", "Pharmacy at Your Doorstep", "Hospital & Clinic Locator"];
        const secondGroup = ["Claim Management", "Family Benefit Management", "Lab Test Booking"];

        const directionKey = direction === "left" ? "left" : "right";

        if (firstGroup.includes(name)) {
            if (startMovingFirst) {
                return {
                    [directionKey]: positionCalc(scrollVal, initalVal),
                    transition: `${directionKey} 0.2s ease`,
                };
            } else if (startMovingSecond && firstGroupLastScroll !== null) {
                return {
                    [directionKey]: positionCalc(firstGroupLastScroll, initalVal),
                    transition: `${directionKey} 0.2s ease`,
                };
            } else {
                return {
                    [directionKey]: initalVal,
                    transition: `${directionKey} 0.2s ease`,
                };
            }
        }

        if (secondGroup.includes(name)) {
            return {
                [directionKey]: startMovingSecond ? positionCalc(scrollVal, initalVal) : initalVal,
                transition: `${directionKey} 0.2s ease`,
            };
        }

        return {
            [directionKey]: initalVal,
            transition: `${directionKey} 0.2s ease`,
        };
    };

    return (
        <div className="ourServiceDiv">
            <div className="hdg">Comprehensive Healthcare Services at Your Fingertips</div>

            <Image
                src={images.MobileMockupMob}
                height={783}
                width={1020}
                alt="Service group Illustration"
                className="MobileMockupMobImg"
            />
            <Image
                className="mobileMockupImg"
                src={images.MobileMockup}
                height={738}
                width={576}
                alt="Mobile mockup"
            />

            {services.map(({ name, icon, className, direction, positionCalc, initalVal }, index) => (
                <div
                    key={index}
                    className={className}
                    style={getDynamicPosition(name, direction, positionCalc, initalVal)}
                >
                    <div>{name}</div>
                    {icon}
                </div>
            ))}
        </div>
    );
};

export default OurService;

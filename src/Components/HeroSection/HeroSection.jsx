"use client";
import ImageHero from "../ImageHeroSection/ImageHero";
import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import "./HeroSection.css";

const HeroSection = () => {
    const [windowWidth, setWindowWidth] = useState();
    const controls = useAnimation();

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (windowWidth && windowWidth >= 930) {
            const handleScroll = () => controls.start({ width: 600 * (1 - (Math.min(window.scrollY / 100, 1))) });
            window.addEventListener("scroll", handleScroll);
            return () => window.removeEventListener("scroll", handleScroll);
        }
    }, [windowWidth, controls]);

    return (
        <div className="heroWrapper">
            <div className="mainHeroSection">
                    <motion.div
                        className="contentLft"
                        animate={controls}
                        initial={{ width: 600 }}
                        transition={{ type: "tween", duration: 0.2, ease: "easeIn" }}
                        style={{ overflow: "hidden" }}
                    >
                    <div className="contentLftMain">
                        <div className="hdgContent"><div>Your <span>Health</span>, One <span>Tap Away</span></div></div>
                        <div className="paraContent">
                            <div>Submit claims, consult doctors, order medicines, and more</div>
                            <div>— with Pakistan’s most powerful healthcare app</div>
                        </div>
                        <div className="btnContentDiv">
                            <button className="exploreBtn">Request Demo</button>
                            <button className="exploreBtn">Download App</button>
                        </div>
                    </div>
                </motion.div>
                <ImageHero />
                <div className="shadeSection"></div>
            </div>
        </div>
    );
};

export default HeroSection;
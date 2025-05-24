"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import './ImageHero.css'

const ImageHeroNew = () => {

    const [rotateVal, setRotateVal] = useState({ rotateX: 46.955, rotateY: 13.4775, rotateZ: 26.955, });
    const [transformVal, setTransformVal] = useState(0);
    const [transformValUp, setTransformValUp] = useState(0);
    const [windowWidth, setWindowWidth] = useState(600);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(()=>{
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const SCROLL_RANGE = 300;
            const progress = Math.min(1, Math.max(0, scrollY * 2 / SCROLL_RANGE));
            const scrollPer = (scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;

            if(scrollPer <= 37){
                const progress = scrollPer / 37;
                const maxTransform = 18;
                const val = Math.floor(progress * maxTransform);

                setTransformVal(val);
                setTransformValUp(val);
            }

            setRotateVal({
                rotateX: 46.955 * (1 - progress),
                rotateY: 13.4775 * (1 - progress),
                rotateZ: 26.955 * (1 - progress),
            });
        }

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    },[]);

    const Images = windowWidth <= 930 ? {
        Row1: [
            "/HeroImage/Cresent_Care_Img1.jpeg",
            "/HeroImage/Cresent_Care_Img2.jpeg",
            "/HeroImage/Cresent_Care_Img3.jpeg",
            "/HeroImage/Cresent_Care_Img4.jpeg",
            "/HeroImage/Cresent_Care_Img5.jpeg",
        ],
        Row2: [
            "/HeroImage/Cresent_Care_Img6.jpeg",
            "/HeroImage/Cresent_Care_Img7.jpeg",
            "/HeroImage/Cresent_Care_Img8.jpeg",
            "/HeroImage/Cresent_Care_Img9.jpeg",
            "/HeroImage/Cresent_Care_Img2.jpeg",
        ],
        Row3: [
            "/HeroImage/Cresent_Care_Img3.jpeg",
            "/HeroImage/Cresent_Care_Img4.jpeg",
            "/HeroImage/Cresent_Care_Img5.jpeg",
            "/HeroImage/Cresent_Care_Img6.jpeg",
            "/HeroImage/Cresent_Care_Img7.jpeg",
        ],
        Row4: [
            "/HeroImage/Cresent_Care_Img8.jpeg",
            "/HeroImage/Cresent_Care_Img9.jpeg",
            "/HeroImage/Cresent_Care_Img1.jpeg",
            "/HeroImage/Cresent_Care_Img3.jpeg",
            "/HeroImage/Cresent_Care_Img5.jpeg",
        ]
    } : {
        Row1: [
            "/HeroImage/ProfileImg2.jpg",
            "/HeroImage/SignInImage.jpg",
            "/HeroImage/UtilityImage.jpg",
            "/HeroImage/ProfileImg.jpg",
            "/HeroImage/ClaimImage.jpg",
        ],
        Row2: [
            "/HeroImage/CompanyCodeImg.jpg",
            "/HeroImage/ClaimImage.jpg",
            "/HeroImage/SignInImage.jpg",
            "/HeroImage/UtilityImage.jpg",
            "/HeroImage/ProfileImg.jpg",
        ],
        Row3: [
            "/HeroImage/ProfileImg2.jpg",
            "/HeroImage/ProfileImg.jpg",
            "/HeroImage/ClaimImage.jpg",
            "/HeroImage/SignInImage.jpg",
            "/HeroImage/UtilityImage.jpg",
        ],
        Row4: [
            "/HeroImage/ProfileImg2.jpg",
            "/HeroImage/SignInImage.jpg",
            "/HeroImage/UtilityImage.jpg",
            "/HeroImage/ProfileImg.jpg",
            "/HeroImage/ClaimImage.jpg",
        ]
    }

    return (
        <div style={{transform: windowWidth >=930 ? `translate3d(0px, 150px, 0px) scale3d(1, 1, 1) rotateX(${rotateVal.rotateX}deg) rotateY(${rotateVal.rotateY}deg) rotateZ(${rotateVal.rotateZ}deg) skew(0deg, 0deg)` : `translate3d(0px, 150px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`, transition: "2s all ease",}} className="imageHeroSectionNew">
            <div style={{transform: `translate3d(0px, ${transformValUp}.08325%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,transition: "0.6s all ease"}}>{Images.Row1.map((images, id) => <Image src={images} alt={`Image${id}`} width={512} height={384} key={id} /> )}</div>
            <div style={{transform: `translate3d(0px, -${transformVal}.08325%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,transition: "0.6s all ease"}}>{Images.Row2.map((images, id) => <Image src={images} alt={`Image${id}`} width={512} height={384} key={id} /> )}</div>
            <div style={{transform: `translate3d(0px, ${transformValUp}.08325%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,transition: "0.6s all ease"}}>{Images.Row3.map((images, id) => <Image src={images} alt={`Image${id}`} width={512} height={384} key={id} />)}</div>
            <div style={{transform: `translate3d(0px, -${transformVal}.08325%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,transition: "0.6s all ease"}}>{Images.Row4.map((images, id)=> <Image src={images} alt={`Image${id}`} width={512} height={384} key={id} /> )}</div>
        </div>
    )
}

export default ImageHeroNew
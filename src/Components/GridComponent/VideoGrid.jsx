"use client";

import Image from 'next/image'
import ThumbnailImage from "@/../public/ThumbnailImage.png"
import { CirclePlay } from "lucide-react"
import { useState } from "react"

const VideoGrid = () => {

    const [playVideo, setPlayVideo] = useState(false);

    const handleVideo = (e) => {
        setInterval(()=>{
            setPlayVideo(false);
        }, 60000);
    }

    return (
        <>
            {playVideo?<div className="videoDiv">
                <video autoPlay={true} onPlay={handleVideo} width={150} height={150} src="/Video.mp4"></video>
            </div>:
            <div onClick={()=>setPlayVideo(true)} className="innerGridBoxTwoThumbnail">
                <CirclePlay className="circlePlay" />
                <Image src={ThumbnailImage} width={666} height={375} alt='Error' />
            </div>
            }
            
        </>
    )
}

export default VideoGrid
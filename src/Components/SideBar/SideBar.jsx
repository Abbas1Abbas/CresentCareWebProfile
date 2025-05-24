"use client"

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { sideBarLftData, sideBarRgtData } from './sideBarData'
import SideBarAccordion from './SideBarAccordion'
import './sideBar.css'

const SideBar = ({SideBarOpen, setSideBarOpen}) => {

    const sideBarRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (sideBarRef.current && !sideBarRef.current.contains(e.target)) {
                setSideBarOpen(false);
            }
        };

        if (SideBarOpen) document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [SideBarOpen]);



    return (
        <div ref={sideBarRef} className={`${SideBarOpen?"activeSideBar":"notActiveSideBar"} sideBarDiv`}>
            <div className="searchDiv">
                <div>
                    <span>Search...</span>
                    <span><Image src={'/search.png'} width={17} height={17} alt='SearchIcon' /></span>
                </div>
                <div>
                    <span onClick={()=>setSideBarOpen(false)}><Image src={'/cross.png'} width={20} height={20} alt='CrossIcon' /></span>
                </div>
            </div>
            <div className="linkDivLft">
                {sideBarLftData.map((sideBarLft,idx)=>{
                    return <SideBarAccordion sideBarLft={sideBarLft} key={idx} />
                })}
            </div>
            <div className="linkDivRgt">
                {sideBarRgtData.map(({title, link}, idx)=>{
                    return <Link href={link} key={idx}>{title}</Link>
                })}
            </div>
        </div>
    )
}

export default SideBar
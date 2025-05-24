"use client";

import Image from 'next/image';
import Link from 'next/link'
import { useState } from 'react';

const SideBarAccordion = ({sideBarLft}) => {
    
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='mainSideAccordion'>
            <div className='accordionMainWrapper'>
                <Link href={sideBarLft.link}>{sideBarLft.title}</Link>
                {sideBarLft.childrens && <div><Image onClick={()=>setIsOpen((prev)=>!prev)} className={`${isOpen?"activeChrevon":"normalChrevon"}`} width={18} height={18} src={'/chevron.png'} alt='Chevron' /></div>}
            </div>
            {sideBarLft.childrens && <div className='childDiv' style={{transition: "0.3s all ease", height: isOpen ? sideBarLft.childrens.length*51+"px" : "0px"}}>
                {sideBarLft.childrens && sideBarLft.childrens.map((childData, idx)=>{
                    return <SideBarAccordion sideBarLft={childData} key={idx} />
                })}
            </div>}
        </div>
    )
}

export default SideBarAccordion
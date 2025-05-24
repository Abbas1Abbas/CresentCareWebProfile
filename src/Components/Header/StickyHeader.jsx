import Link from 'next/link'
import { mainHeaderLftData, mainHeaderRgtData } from './HeaderData'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useContext } from "react"
import './Header.css'
import { UserContext } from '@/Context/MainContext'

const StickyHeader = ({setSideBarOpen}) => {

    const { cartItem } = useContext(UserContext);
    const [topVal, setTopVal] = useState(-92);

    useEffect(()=>{

        const handleScroll = () => {
            if(window.scrollY >= 142){
                setTopVal(0);
            }else{
                setTopVal(-92);
            }
        }

        window.addEventListener('scroll', handleScroll);
        return ()=> window.removeEventListener('scroll', handleScroll);
    },[]);

    return (
        <div className={"mainHeaderDiv mainStickyHeader"} style={{top: topVal+"px", position: topVal===-92?"absolute":"sticky"}} >
            <div className="mainHeaderLft">
                <Image onClick={()=>setSideBarOpen(true)} src={'/menu.png'} className="MenuBarImg" alt="MenuBar" width={23} height={23} />
                <div>
                    {mainHeaderLftData.map((lftLinks, idx)=>{
                        return <Link key={idx} href={lftLinks.link}>{lftLinks.name}</Link>
                    })}
                </div>
            </div>
            <div className="logoDiv">AQUAZZURA</div>
            <div className="mainHeaderRgt">
                {mainHeaderRgtData.map((rgtLinks, idx)=>{
                    return <Link key={idx} href={rgtLinks.link}>
                        <Image src={rgtLinks.icon} alt={rgtLinks.name} width={23} height={23} />
                        {rgtLinks.name === "Cart" && <span className='cartItem'>{cartItem}</span>}
                    </Link>
                })}
            </div>
        </div>
    )
}

export default StickyHeader
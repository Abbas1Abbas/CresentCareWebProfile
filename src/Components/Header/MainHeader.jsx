import Link from "next/link"
import { mainHeaderLftData, mainHeaderRgtData } from "./HeaderData"
import { UserContext } from "@/Context/MainContext"
import Image from "next/image"
import './Header.css'
import { useContext } from "react"

const MainHeader = ({setSideBarOpen}) => {

    const { cartItem } = useContext(UserContext);

    return (
        <div className={"mainHeaderDiv"} >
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
                        {rgtLinks.name === "Cart" && <span className="cartItem">{cartItem}</span>}
                    </Link>
                })}
            </div>
        </div>
    )
}

export default MainHeader
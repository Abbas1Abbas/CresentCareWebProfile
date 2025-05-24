"use client"

import Image from "next/image"
import Logo from "@/../public/logo.png"
import { Text, X } from 'lucide-react';
import { useState } from "react";
import './Header.css'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("Home");

    const navLinks = [ "Home", "Education", "E-Commerce", "Nft", "Contact" ]

    return (
        <header className="header">
            <div className="firstHeader">
                <Image draggable="false" width={175} height={50} alt="Logo" src={Logo} className="logo" />
                <ul>{navLinks.map((navLink)=> <li onClick={()=>setActiveLink(navLink)} className={activeLink === navLink ? "active" : ""} key={navLink}>{navLink}</li>)}</ul>
                <button>Download App</button>
                <div className="iconsDiv">
                    <div onClick={()=>setIsMenuOpen((prev)=>!prev)} className="hamBurgerDiv">{isMenuOpen ? <X /> : <Text />}</div>
                </div>
            </div>
            <div className={`${isMenuOpen ? "secondHeaderOpen" : "secondHeader"}`}>
                <ul>{navLinks.map((navLink) => <li onClick={()=>setActiveLink(navLink)} className={activeLink === navLink ? "active" : ""} key={navLink}>{navLink}</li>)}</ul>
            </div>
        </header>
    )
}

export default Header
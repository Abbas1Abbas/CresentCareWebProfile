"use client";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { countryData } from "./CountryData";

const FormHandler = () => {
    const [currentActive, setCurrentActive] = useState(0);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setShowDropdown(false);
        }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <form className="mainForm">
            <div className="subHdgForm">Request a Corporate Demo</div>
            <div ref={dropdownRef} className="numberInputDiv">
                <div className="countryDropdown">
                    <div onClick={()=>setShowDropdown((prev)=>!prev)} className="activeCountry">
                        <Image width={countryData[currentActive].width} height={countryData[currentActive].height} src={countryData[currentActive].flag} alt={countryData[currentActive].country} />
                        <div>{countryData[currentActive].codeNo}</div>
                        <ChevronDown />
                    </div>

                    <div style={{display: showDropdown?"flex":"none"}} className="dropdownList">
                        {countryData.map((item, idx) => {
                            if (idx === currentActive) return null;
                            return (
                                <div
                                    key={idx}
                                    onClick={() => setCurrentActive(idx)}
                                    className="dropdownItem"
                                >
                                    <Image
                                        width={item.width}
                                        height={item.height}
                                        src={item.flag}
                                        alt={item.country}
                                    />
                                    <div>{item.codeNo}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <input required type="number" placeholder="Number" />
            </div> 
            
            <div className="nameInput"><input required minLength="3" pattern="^[A-Za-z\s]+$" type="text" placeholder="Full Name" /></div>
            <div className="nameInput"><input required type="text" pattern="^[A-Za-z\s]+$" minLength={1} placeholder="Company Name" /></div>
            <div className="nameInput"><input required type="email" minLength={9} placeholder="Company Email" /></div>
            <button type="submit" className="btnDivForm">Submit</button>
        </form>
    );
};

export default FormHandler;

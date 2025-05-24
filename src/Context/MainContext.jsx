"use client";

import { createContext, useState } from "react";
import Header from "@/Components/Header/Header";
import SideBar from "@/Components/SideBar/SideBar";
import StickyHeader from "@/Components/Header/StickyHeader";
import './Imp.css'

export const UserContext = createContext();

const MainContext = ({children}) => {
    const cartItem = 150;
    const [SideBarOpen, setSideBarOpen] = useState(false);
    
    return (
        <UserContext.Provider value={{cartItem}}>
            <SideBar setSideBarOpen={setSideBarOpen} SideBarOpen={SideBarOpen} />
            <Header setSideBarOpen={setSideBarOpen} />
            <StickyHeader setSideBarOpen={setSideBarOpen} />
            {!SideBarOpen && 
                <>
                    {children}
                </>
            }
        </UserContext.Provider>
    )
}

export default MainContext
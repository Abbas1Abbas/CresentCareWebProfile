"use client";

import TopHeader from './TopHeader'
import MainHeader from './MainHeader'
import BottomHeader from './BottomHeader'

// All Header Css
import './Header.css'

const Header = ({setSideBarOpen}) => {
    return (
        <header className='headerMain'>
            <TopHeader />
            <MainHeader setSideBarOpen={setSideBarOpen} />
            <BottomHeader />
        </header>
    )
}

export default Header
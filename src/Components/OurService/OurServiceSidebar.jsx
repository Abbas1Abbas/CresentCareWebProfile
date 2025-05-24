"use client"

import { useEffect } from "react";
import OurServiceSidebarCard from "./OurServiceSidebarCard";
import { ourServiceData } from './OurServiceData';

const OurServiceSidebar = ({ ourActiveService, setOurActiveService, isSticky, atEnd }) => {

    return (
        <div className={`ourServiceSidebarDiv ${isSticky ? 'sticky' : ''} ${atEnd ? 'atEnd' : ''}`}>
            {ourServiceData.map((sidebarDetail) => (
                <OurServiceSidebarCard
                    key={sidebarDetail.id}
                    setOurActiveService={setOurActiveService}
                    id={sidebarDetail.id}
                    isActive={ourActiveService === sidebarDetail.id}
                    title={sidebarDetail.title}
                    icon={sidebarDetail.icon}
                />
            ))}
        </div>
    );
};

export default OurServiceSidebar;
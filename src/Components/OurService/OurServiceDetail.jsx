"use client"

import { useState } from "react"
import OurServiceSidebar from "./OurServiceSidebar"
import OurServiceSidebarDetail from "./OurServiceSidebarDetail"
import OurServiceSlider from "./OurServiceSlider"
import './OurServiceDetail.css'

const OurServiceDetail = () => {
    const [ourActiveService, setOurActiveService] = useState(1);

    return (
        <div className="ourServiceDetailMainDiv">
            <div className="ourServiceDetailHdg">A Complete Health Ecosystem in Your Pocket</div>
            <div className="ourServiceWrapper">
                <div className="ourServiceDetailDiv">
                    <OurServiceSidebar 
                        ourActiveService={ourActiveService} 
                        setOurActiveService={setOurActiveService}
                    />
                    <OurServiceSidebarDetail ourActiveService={ourActiveService} />
                    <OurServiceSlider />
                </div>
            </div>
        </div>
    )
}

export default OurServiceDetail;
import Image from "next/image"
import { ourServiceData } from "./OurServiceData"

const OurServiceSidebarDetail = ({ourActiveService}) => {
    return (
        <div className='OurServiceSidebarDetailDiv'>
            {ourServiceData.map(({videoUrl, id, title, subTitle, description, buttonTxt})=>{
                if(id===ourActiveService) return (
                    <div key={id} className="flexBoxDetail">
                        <div>
                            <video autoPlay={true} muted={true} controls={false} loop={true} src={videoUrl}></video>
                        </div>
                        <div className='mainServiceDetail'>
                            {title && <div className='titleServiceDetail'>{title}</div>}
                            {subTitle !== "" && <div className='subTitleServiceDetail'>{subTitle}</div>}
                            {description && <div className='subDescServiceDetail'>{description}</div>}
                            {buttonTxt && <div><button className='btnServiceDetail'>{buttonTxt}</button></div>}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default OurServiceSidebarDetail
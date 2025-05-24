import { Hospital, FlaskConical } from 'lucide-react'
import Image from 'next/image'

const OurServiceCard = ({ icon, title, description, buttonTxt }) => {
    return (
        <div className="OurServiceCardDiv">
            {icon.slice(0,6) === "lucide" ? icon === "lucide-Hospital" ? <Hospital /> : <FlaskConical /> : <Image src={icon} alt={title} width={45} height={45} />}
            {title && <div className='titleOfServiceCard'>{title}</div>}
            {description && <div  className='descOfServiceCard'>{description}</div>}
            {buttonTxt && <button className='btnOfServiceCard'>{buttonTxt}</button>}
        </div>
    )
}

export default OurServiceCard
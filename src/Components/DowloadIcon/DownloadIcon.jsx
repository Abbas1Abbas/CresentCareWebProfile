import DownloadImage from '@/../public/download.png'
import Image from "next/image"
import './DownloadIcon.css'

const DownloadIcon = () => {
    return (
        <div className="downloadDiv"><Image src={DownloadImage} width={30} height={30} alt="DownloadIcon" /></div>
    )
}

export default DownloadIcon
import Image from 'next/image'
import {gridData} from './DownloadData'
import './DownloadSection.css'
import Link from 'next/link'

const DownloadSection = () => {

    const btnsData = [
        {
            icon: "/apple.svg",
            subHdg: "Downlod on the",
            link: "https://www.apple.com",
            Hdg: "App Store",
        },
        {
            icon: "/googlePlay.svg",
            subHdg: "GET IT ON",
            link: "https://www.google.com",
            Hdg: "Google Play",
        }
    ]

    return (
        <div className='downloadSection'>
            <div className="lftDownloadSide">
                <Image src={"/DownloadAppFront.png"} alt={"Error"} width={767} height={803} />
            </div>
            <div className="rgtDownloadSide">
                <div className="gridSystem">
                    {gridData.map((data, idx)=>{
                        return <div className='gridBox' key={idx}>
                            <div className='gridVal'>{data.value}</div>
                            <div className='gridDesc'>{data.title}</div>
                        </div>
                    })}
                </div>
                <Image className='mobViewImg' src={"/DownloadAppFront.png"} alt={"Error"} width={767} height={803} />
                <div className='healthMadeDiv'>
                    <div className='healthHdg'>Health made easy</div>
                    <div className='healthDesc'>Download our mobile app to track your vitals for a healthier, happier you!</div>
                    <div className="btnDivHealth">
                        {btnsData.map(({ icon, subHdg, link, Hdg })=>{
                            return (
                                <Link className='linkDiv' key={Hdg} target='_blank' href={link}>
                                    <button>
                                        <Image className='btnImage' src={icon} alt={Hdg} width={40} height={icon.includes("apple") ? 78 : 40} />
                                        <div>
                                            <div>{subHdg}</div>
                                            <div>{Hdg}</div>
                                        </div>
                                    </button>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DownloadSection
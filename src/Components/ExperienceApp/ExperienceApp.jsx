import Image from 'next/image'
import './ExperienceApp.css'

const ExperienceApp = () => {
    return (
        <div className='ExperienceAppDiv'>
            <div>
                <div className='experienceHdg'>Experience Our App Firsthand</div>
                <div className='experiencePara'>Experience our healthcare app for a world of convenience and efficiency at your fingertips.</div>
                <div className='btnDiv'>
                    <button>Download App</button>
                    <button>Request Demo</button>
                </div>
            </div>
            <div>
                <Image src={"/MobileApp.gif"} alt='Error' width={465} height={360} ></Image>
            </div>
        </div>
    )
}

export default ExperienceApp
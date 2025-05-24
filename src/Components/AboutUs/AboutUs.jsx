import Link from 'next/link'
import Image from 'next/image'
import './AboutUs.css'

const AboutUs = () => {
    return (
        <div className='aboutUsSection'>
            <div>
                <div className='hdg'>Your Gateway to Smarter Healthcare</div>
                <div className='aboutPara'>Developed by <Link href={"https://www.zellesolutions.com"} target='_blank'>Zelle Solutions</Link>, this app is designed to simplify every aspect of your healthcare experience. Whether you're an employee or an HR manager, you’ll enjoy full control of your health benefits on the go.</div>
            </div>
            <div>
                <Image src={'/mobileMockup.jpeg'} width={576} height={1280} alt='Error' />
            </div>
        </div>
    )
}

export default AboutUs
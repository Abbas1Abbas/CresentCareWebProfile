import Image from 'next/image'
import { ClientsData } from './ClientsData'
import './OurBestClient.css'

const OurBestClient = () => {
    return (
        <div className='ourClientDiv'>
            <div className='ourClientHdg'>Corporate Clients / Trusted Partners</div>
            <div className='ourClientSlider'>
                {ClientsData.map(({id, logo, name}) =>
                    <div className='ourClientBox' key={id}>
                        <Image src={logo} alt={name} width={222} height={100} />
                    </div>
                )}
            </div>

        </div>
    )
}

export default OurBestClient
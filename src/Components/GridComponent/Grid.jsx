import Image from 'next/image'
import VideoGrid from './VideoGrid'
import './Grid.css'

const Grid = () => {

    const cardBoxObj = [
        {
            value: "20K+",
            description: "Instant Video Call Completed"
        },
        {
            value: "84%",
            description: "Success rate in health improvement"
        },
    ]

    return (
        <div className="mainGrid">
            <div className="innerGrid">
                <div className="innerGridBox">
                    {cardBoxObj.map((cardBox, idx)=>{
                        return (
                            <div key={idx}>
                                <div className='valHdg'>{cardBox.value}</div>
                                <div className='cardDesc'>{cardBox.description}</div>
                            </div>
                        )
                    })}
                </div>
                <div className="innerGridBoxTwo">
                    <VideoGrid />
                </div>
            </div>
            <div className='secondInnerGrid'>
                <div className='secondInnerFlex'>
                    <div>
                        <Image src={"/reportImg.png"} alt='Error' width={384} height={405} />
                    </div>
                    <div>
                        <div className='valHdg'>160+</div>
                        <div className='cardDesc'>Clients In Pakistan</div>
                    </div>
                </div>
                <div className='activeUsers'>
                    <div>
                        <div className='valHdg'>70K+</div>
                        <div className='cardDesc'>Active Users In Pakistan</div>
                    </div>
                    <div>
                        <Image width={384} height={373} alt='Doctor' src={"/Doctors/Doctor8.png"} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Grid
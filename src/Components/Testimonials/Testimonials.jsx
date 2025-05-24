import Image from 'next/image'
import { testimonialsData } from './testimonialData'
import './Testimonials.css'

const Testimonials = () => {   

    return (
        <div className='testimonialMain'>
            <div className='testimonialHdg'>Testimonials</div>
            <div className='testimonialSubHdg'>Hear It from Our Users</div>
            <div className='testimonialSlider'>
                {testimonialsData.map((testimonialData, keyIdx)=>{
                    return (
                        <div key={keyIdx}>
                            <div className='testimonialGiveDiv'>
                                <Image src={testimonialData.image} width={testimonialData.width} height={testimonialData.height} alt={testimonialData.name} />
                                <div>
                                    <div>
                                        <div className='nameDiv'>{testimonialData.name}</div>
                                        <div className='jobPostDiv'>{testimonialData.jobPost}</div>
                                    </div>
                                    <div>{testimonialData.date}</div>
                                </div>
                            </div>
                            <div className='reviewDiv'>“{testimonialData.data}”</div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Testimonials
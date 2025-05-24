"use client"

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { healthConcernData } from './HealthConcernData'
import HealthConcernCard from './HealthConcernCard';
import './HealthConcern.css'

const HealthConcern = () => {

    const scrollRef = useRef(null);
    const scrollLeft = () => scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    const scrollRight = () => scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });

    const handleScroll = (e) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.target;
        if (scrollLeft + clientWidth >= scrollWidth - 5) {
            setHealthSliderData(prev => [
                ...prev,
                ...prev.map((item, index) => ({ ...item, id: item.id + prev.length  }))
            ]);
        }
    };

    const [healthSliderData, setHealthSliderData] = useState(healthConcernData);

    return (
        <div className='healthDiv'>
            <div className='healthConcernTextDiv'>
                <div className='hdgHealthDiv'>Health concerns</div>
                <div className='paraHealthDiv'>From migraines to rashes, our expertise are here to help</div>
            </div>
            <div className='mainHealthDiv'>
                <div className='arrowDiv' onClick={scrollLeft}>
                    <ArrowLeft />
                </div>
                <div ref={scrollRef} onScroll={handleScroll} className='healthConcernDiv'>
                    {healthSliderData.map(({title, id, image})=>{
                        return <HealthConcernCard
                            key={id}
                            title={title}
                            image={image}
                        />
                    })}
                </div>
                <div className='arrowDiv' onClick={scrollRight}>
                    <ArrowRight />
                </div>
            </div>
        </div>
    )
}

export default HealthConcern
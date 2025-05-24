import {sliderData} from './SliderData'

const Pagination = ({activeIndex, setActiveIndex}) => {
    return (
        <div className='mainPagDiv'>
            {sliderData.map((slide)=>{
                return <div onClick={()=>setActiveIndex(slide.id)} key={slide.id} className={`${activeIndex===slide.id?"activePag":"circlePag"}`}></div>
            })}
        </div>
    )
}

export default Pagination
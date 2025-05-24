import CardSlider from '../CardSlide/CardSlider'
import './HealthBenefit.css'

const HealthBenefit = () => {
    return (
        <div className='mainHealthBenefitDiv'>
            <div className="healthSideBar"></div>
            <div className='healthBenefitDiv'>
                <div className='healthBenefitHdg'>Comprehensive health benefits</div>
                <CardSlider />
            </div>
        </div>
    )
}

export default HealthBenefit
import Image from 'next/image'
import './Solutions.css'
import SolutionAccordion from './SolutionAccordion'

const Solutions = () => {
    return (
        <div className='solutionsContainer'>
            <h3>5 solutions with the Cresent Care App</h3>
            <div className='solutionsContentMain'>
                <div className='imageDiv'>
                    <Image width={1080} height={973} src={"/HealthCampImg.png"} alt={"Error"} />
                </div>
                <SolutionAccordion />
            </div>
        </div>
    )
}

export default Solutions
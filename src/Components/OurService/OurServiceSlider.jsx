import OurServiceCard from "./OurServiceCard"
import {ourServiceData} from './OurServiceData'

const OurServiceSlider = () => {

    return (
        <div className='ourServiceSlider'>
            {ourServiceData.map(({icon, buttonTxt, description, title, id}) =>
            <OurServiceCard
                icon={icon}
                key={id}
                title={title}
                description={description}
                buttonTxt={buttonTxt}
            />)}
        </div>
    )
}

export default OurServiceSlider
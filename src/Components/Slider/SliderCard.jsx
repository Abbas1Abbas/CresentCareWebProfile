import Image from "next/image"

const SliderCard = ({activeIndex,id, btnText, img,title}) => {
    return (
        <div className={`${activeIndex===id?"activeSlider":"hiddenSlider"} sliderCardDiv`}>
            <div>
                <div className="sliderCardTitleDiv">{title}</div>
                <button className="sliderCardBtnMob">{btnText}</button>
            </div>
            <div className="sliderCardBtnDiv">
                <button className="sliderCardBtn">{btnText}</button>
            </div>
            <div className="imageSliderDiv">
                <div className="circleSlider1"></div>
                <div className="circleSlider2"></div>
                <Image src={img} alt={title} width={384} height={409} />
            </div>
        </div>
    )
}

export default SliderCard
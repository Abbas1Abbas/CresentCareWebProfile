import Image from "next/image"

const CardSlide = ({slideWidth, imageUrl, title, description, btnTxt, idx}) => {
    return (
        <div className="cardSlideDiv" style={{marginLeft: idx === 0 ? "9px" : "0", transition: "0.5s all ease-in-out", transform: slideWidth}}>
            <div className="cardTitleDiv">{title}</div>
            <div className="cardDescriptionDiv">{description}</div>
            <Image className="cardSlideImage" src={imageUrl} alt={title} width={384} height={436}  />
            <button className="cardSlideBtn">{btnTxt}</button>
        </div>
    )
}

export default CardSlide
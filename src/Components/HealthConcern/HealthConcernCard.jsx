import Image from "next/image"

const HealthConcernCard = ({ title, image }) => {
    return (
        <div className="healthConcernCard">
            <Image className="healthConcernImg" src={image} alt="Error" width={384} height={328} />
            <div className="healthConcernTitle">{title}</div>
        </div>
    )
}

export default HealthConcernCard
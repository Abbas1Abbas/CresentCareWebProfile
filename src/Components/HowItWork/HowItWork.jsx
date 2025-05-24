import Image from "next/image"
import './HowItWork.css'

const HowItWork = () => {

    const steps = [
        {
            icon: "/downloadIcon.png",
            title: "Download the App",
        },
        {
            icon: "/identity.png",
            title: "Sign up using CNIC or Employee ID",
        },
        {
            icon: "/healthBenefit.png",
            title: "Start using your health benefits instantly",
        },
    ]

    return (
        <div className="mainHowItWorkDiv">
            <div className="hdgDivDownload">
                <div>Simple Setup.</div>
                <div> Seamless Use.</div>
            </div>
            <div className="gridSystemDownload">
                {steps.map((step)=>{
                    return (
                        <div className="gridBoxDownload" key={step.title}>
                            <div className="gridBoxDownloadIconDiv"><Image src={step.icon} alt={step.title} width={50} height={50}  /></div>
                            <div className="titleGridDiv">{step.title}</div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default HowItWork
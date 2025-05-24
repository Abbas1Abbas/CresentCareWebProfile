import Image from "next/image";
import './ConnectDoctor.css'

const ConnectDoctor = () => {

    const gridVals = [
        {
            val: "10+ Years",
            text: "Healthcare Administration Experience",
        },
        {
            val: "500+",
            text: "Network Hospitals Across Regions",
        },
        {
            val: "24/7",
            text: "Real-Time Claim Support Availability",
        },
        {
            val: "Multi-tier",
            text: "Employees, Dependents, Admins",
        },
        // {
        //     val: "ISO-Certified",
        //     text: "End-to-End Data Protection Standards",
        // }
    ];

    return (
        <div className="connectWithDoctorDiv">
            <div>
                <div className="connectHdg">Designed by a Leading TPA — Built for Trust & Ease</div>
                <div className="gridBoxConnect">
                    {gridVals.map((gridVal, idx)=>{
                        return (
                            <div key={idx}>
                                <div className="valDiv">{gridVal.val}</div>
                                <div className="descDiv">{gridVal.text}</div>
                            </div>
                        )
                    })}
                </div>
                <button className="callUsBtn">Download Now</button>
            </div>
            <div>
                <Image alt="Error" width={576} height={1236} src={"/HeroImage/Cresent_Care_Img3.jpeg"} />
            </div>
        </div>
    )
}

export default ConnectDoctor
"use client";

import Image from "next/image";

export const images = {
    MobileMockup: "/mobileMockup.jpeg",
    MobileMockupMob: "/service-group-image.png",
    Doctor: "/doctor.png",
    laboratorium: "/laboratorium.png",
    pharmacyDoor: "/pharmacyDoorstep.png",
    hospital: "/hospital.png",
    family: "/family.png",
    Report: "/claim-management.png",
};

export const parseValueAndUnit = (str) => {
    const match = str.match(/^(-?\d+)(\w+)$/);
    if (!match) return { value: 0, unit: "" };
    return { value: parseInt(match[1], 10), unit: match[2] };
};

export const services = [
    {
        name: "Doctor Online",
        icon: <Image width={100} height={100} src={images.Doctor} alt="Doctor consultation" />,
        className: "hospitalVisitDiv",
        direction: "left",
        initalVal: "300px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 30) * (250)) * 2.3}${unit}`;
        },
    },
    {
        name: "Pharmacy at Your Doorstep",
        icon: <Image width={80} height={80} src={images.pharmacyDoor} alt="Doctor consultation" />,
        className: "doctorConsultantDiv",
        direction: "left",
        initalVal: "-10px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 27) * (250)) * 2.3}${unit}`;
        },
    },
    {
        name: "Lab Test Booking",
        icon: <Image width={75} height={75} src={images.laboratorium} alt="Doctor consultation" />,
        className: "labDiagnosticsDiv",
        direction: "left",
        initalVal: "-10px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 25) * (250)) * 2.3}${unit}`;
        },
    },
    {
        name: "Claim Management",
        icon: <Image width={75} height={75} src={images.Report} alt="Claim submission report" />,
        className: "pharmacyDiv",
        direction: "right",
        initalVal: "220px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 28) * (200)) * 2.3}${unit}`;
        },
    },
    {
        name: "Family Benefit Management",
        icon: <Image width={70} height={70} src={images.family} alt="Electronic medical records" />,
        className: "electronicMedicalDiv",
        direction: "right",
        initalVal: "-10px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 24) * (180)) * 2.3}${unit}`;
        },
    },
    {
        name: "Hospital & Clinic Locator",
        icon: <Image width={95} height={95} src={images.hospital} alt="Pharmacy icon" />,
        className: "claimSubbmissionDiv",
        direction: "right",
        initalVal: "-10px",
        positionCalc: (val, initial) => {
            const { value, unit } = parseValueAndUnit(initial);
            return `${((1 - val / 28) * (280)) * 2.3}${unit}`;
        },
    },
];

// src\app\page.js => home => /

import OurBestClient from "@/Components/OurBestClient/OurBestClient"

import HealthBenefit from "@/Components/HealthBenefit/HealthBenefit"
import HeroSection from "@/Components/HeroSection/HeroSection"
import OurService from "@/Components/OurService/OurService"
import Grid from "@/Components/GridComponent/Grid"
import ConnectDoctor from "@/Components/ConnectDoctor/ConnectDoctor"
import ExperienceApp from "@/Components/ExperienceApp/ExperienceApp"
import OurServiceDetail from "@/Components/OurService/OurServiceDetail"
import Slider from "@/Components/Slider/Slider"
import HealthConcern from "@/Components/HealthConcern/HealthConcern"
import DownloadSection from "@/Components/DownloadComponent/DownloadSection"
import FAQ from "@/Components/FAQ/FAQ"
import Solutions from "@/Components/Solutions/Solutions"
import AboutUs from "@/Components/AboutUs/AboutUs"
import Testimonials from "@/Components/Testimonials/Testimonials"
import CallToAction from "@/Components/CallToAction/CallToAction"
import HowItWork from "@/Components/HowItWork/HowItWork"

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutUs />
      <OurService />
      <OurServiceDetail />
      <ExperienceApp />
      <Solutions />
      {/* <HealthBenefit /> */}
      {/* <Slider /> */}
      {/* <Grid /> */}
      {/* <HealthConcern /> */}
      <HowItWork />
      <ConnectDoctor />
      <Testimonials />
      <OurBestClient />
      {/* <DownloadSection /> */}
      <FAQ />
      <CallToAction />
    </>
  )
}

export default HomePage
import NavBar from "../Layout/NavBar"
import Footer from "../Layout/Footer"
import PageHeader from "../Layout/PageHeader"
import AboutSession from "../Components/Services_Components/AboutSession"

import OurServices from "../Components/Home_Components/OurServices"
import WhoWeAre from "../Components/Services_Components/WhoWeAreSection"
import { allServices } from "../Data/services"
export default function Services() {
  return (
    <div className="h-screen w-full">
      <div className="bg-[#1f1f1ff0] h-2/3  ">
        <NavBar></NavBar>
        <PageHeader title={<>Our Serivces</>} breadcrumb="Services"></PageHeader>
      </div>
      <AboutSession></AboutSession>
      <OurServices services={allServices} columns={15}></OurServices>
      <WhoWeAre></WhoWeAre>
      <Footer></Footer>
    </div>
  )
}

import NavBar from "../Shared/Layout/NavBar"
import Footer from "../Shared/Layout/Footer"
import PageHeader from "../Shared/Layout/PageHeader"
import AboutSession from "../Components/Services/AboutSession"

import OurServices from "../Components/Home/OurServices"
import WhoWeAre from "../Components/Services/WhoWeAreSection"
import { allServices } from "../Shared/Data/services"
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

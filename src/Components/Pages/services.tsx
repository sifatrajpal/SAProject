import NavBar from "../Layout/NavBar"
import Footer from "../Layout/Footer"
import PageHeader from "../Layout/PageHeader"
import AboutSession from "../Sections/AboutSession"
import OurServices from "../Sections/OurServices"
import WhoWeAre from "../Sections/WhoWeAreSection"

export default function Services() {
  return (
    <div className="h-screen w-full">
      <div className="bg-[#1f1f1ff0] h-2/3  ">
        <NavBar></NavBar>
        <PageHeader title={<>Our Serivces</>} breadcrumb="Services"></PageHeader>
      </div>
      <AboutSession></AboutSession>
      <OurServices></OurServices>
      <WhoWeAre></WhoWeAre>
      <Footer></Footer>
    </div>
  )
}

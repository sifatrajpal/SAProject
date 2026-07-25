import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import HomeHero from "../Sections/HomeHero"
import OurServices from "../Sections/OurServices"
import { allServices } from "../../Data/services"
import AboutTeaser from "../Sections/AboutTeaser"
import TrackRecord from "../Sections/TrackRecord"
import ProcessSection from "../Sections/ProcessSection"
import HomeContact from "../Sections/HomeContact"
import OurClient from "../Sections/OurClient"
import TeamSection from "../Sections/TeamSection"
import ReadOurBlog from "../Sections/ReadOurBlog"
export const Home = () => {





  return (
    <div className="w-full">
      <div className="relative  lg:h-screen">

        <div className="absolute inset-0 bg-[url(https://saprojects.in/assets/images/stratalign/hero-main.jpg)] bg-cover bg-center"></div>

        <div className="absolute inset-0 bg-black/50"></div>


        <div className="relative z-10">
          <NavBar />
          <HomeHero></HomeHero>
        </div>
      </div>
        <OurServices services={allServices.slice(0, 4)}></OurServices>
        <AboutTeaser></AboutTeaser>
        <TrackRecord></TrackRecord>
        <ProcessSection></ProcessSection> 
        <OurClient></OurClient>
        <TeamSection></TeamSection>
        <HomeContact></HomeContact>
        <ReadOurBlog></ReadOurBlog>
        <Footer />
    </div>
  )
}
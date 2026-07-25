import Footer from "../Shared/Layout/Footer"
import NavBar from "../Shared/Layout/NavBar"
import HomeHero from "../Components/Home/HomeHero"
import OurServices from "../Components/Home/OurServices"
import { allServices } from "../Shared/Data/services"
import AboutTeaser from "../Components/Home/AboutTeaser"
import TrackRecord from "../Components/Home/TrackRecord"
import ProcessSection from "../Components/Home/ProcessSection"
import HomeContact from "../Components/Home/HomeContact"
import OurClient from "../Components/Home/OurClient"
import TeamSection from "../Components/About/TeamSection"
import ReadOurBlog from "../Components/Home/ReadOurBlog"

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
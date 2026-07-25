import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import HomeHero from "../Components/HomeHero"
import OurServices from "../Components/Home_Components/OurServices"
import { allServices } from "../Data/services"
import AboutTeaser from "../Components/Home_Components/AboutTeaser"
import TrackRecord from "../Components/Home_Components/TrackRecord"
import ProcessSection from "../Components/Home_Components/ProcessSection"
import HomeContact from "../Components/Home_Components/HomeContact"
import OurClient from "../Components/Home_Components/OurClient"
import TeamSection from "../Components/About_Components/TeamSection"
import ReadOurBlog from "../Components/Home_Components/ReadOurBlog"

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
import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import PageHeader from "../Layout/PageHeader"
import ExpertTeam from "../Components/Team_Components/ExpertTeam"
import TeamSection from "../Components/About_Components/TeamSection"

export default function Team() {
  return (
    <div className="h-screen w-full">
      <div className="bg-[#1f1f1ff0] h-2/3  ">
        <NavBar></NavBar>
        <PageHeader title={<>Our Serivces</>} breadcrumb="Team"></PageHeader>
      </div>
      <TeamSection></TeamSection>
      <ExpertTeam></ExpertTeam>
      <Footer></Footer>
    </div>
  )
}

import Footer from "../Shared/Layout/Footer"
import NavBar from "../Shared/Layout/NavBar"
import PageHeader from "../Shared/Layout/PageHeader"
import ExpertTeam from "../Components/Team/ExpertTeam"
import TeamSection from "../Components/About/TeamSection"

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

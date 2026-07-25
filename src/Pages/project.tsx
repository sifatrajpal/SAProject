import Footer from "../Shared/Layout/Footer"
import NavBar from "../Shared/Layout/NavBar"
import PageHeader from "../Shared/Layout/PageHeader"
import ProjectSection from "../Components/Project/ProjectSection"

export default function Project() {
  return (
        <div className="h-screen w-full">
          <div className="bg-[#1f1f1ff0] h-2/3  ">
            <NavBar></NavBar>
            <PageHeader title={<>Our Serivces</>} breadcrumb="Project"></PageHeader>
          </div>
          <ProjectSection></ProjectSection>
          <Footer></Footer>
        </div>
  )
}

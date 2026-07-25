import Footer from "../Shared/Layout/Footer"
import NavBar from "../Shared/Layout/NavBar"
import PageHeader from "../Shared/Layout/PageHeader"
import OurContact from "../Components/Contact/OurContact"
import ContactSection from "../Components/Contact/ContactSection"

export default function Contact() {
  return (
        <div className="h-screen w-full">
          <div className="bg-[#1f1f1ff0] h-2/3  ">
            <NavBar></NavBar>
            <PageHeader title={<>Our Serivces</>} breadcrumb="Contact"></PageHeader>
          </div>
          <OurContact></OurContact>
          <ContactSection></ContactSection>
          <Footer></Footer>
        </div>
  )
}

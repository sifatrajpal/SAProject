import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import PageHeader from "../Layout/PageHeader"
import OurContact from "../Components/Contact_Components/OurContact"
import ContactSection from "../Components/Contact_Components/ContactSection"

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

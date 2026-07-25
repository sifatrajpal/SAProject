import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import PageHeader from "../Layout/PageHeader"
import BlogGridSection from "../Components/Blog_Components/BlogGridSection"
export default function Blog() {
  return (
    <div className="w-full h-screen"> 
      <div className="bg-[#1f1f1ff0] h-2/3">
        <NavBar></NavBar>
        <PageHeader title={<>StratAlign Insights</>} breadcrumb="Blog"></PageHeader>
      </div>
      <BlogGridSection></BlogGridSection>

      <Footer></Footer>
    </div>
  )
}

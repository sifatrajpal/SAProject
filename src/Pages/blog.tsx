import Footer from "../Shared/Layout/Footer"
import NavBar from "../Shared/Layout/NavBar"
import PageHeader from "../Shared/Layout/PageHeader"
import BlogGridSection from "../Components/Blog/BlogGridSection"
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

import Footer from "../Layout/Footer"
import NavBar from "../Layout/NavBar"
import PageHeader from "../Layout/PageHeader"

export const Home = () => {
    return (
            <div className="h-screen w-full">
              <div className="bg-[#1f1f1ff0] h-2/3  ">
                <NavBar></NavBar>
                <PageHeader title={<>Our Serivces</>} breadcrumb="Project"></PageHeader>
              </div>
              <Footer></Footer>
            </div>
    ) 
}


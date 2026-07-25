import SectionHeading from "../../Shared/UI/SectionHeading"
import { Link } from "react-router-dom"
export default function WhoWeAre(){
    return(
        <div className="w-full  py-5">
            <div className="lg:max-w-4/5 mx-auto lg:flex">
                <div className="my-8 mx-3">
                    <img src="https://saprojects.in/assets/images/innerpage/gallery/who-we2.jpg" alt="" />
                </div>
                <div className="px-8">
                    <SectionHeading eyebrow="Who We Are ___" title="Target Clients We Serve"></SectionHeading>
                    <div className="px-8">

                        <p className="text-[#797E88]">StratAlign Advisors partners with governments, developers and institutional investors to translate strategic intent into bankable, sustainable infrastructure outcomes.</p>
                        <div className="flex">
                            <div>
                                <img src="" alt="" />
                            </div>
                            <div className="py-7 flex space-x-3">
                                <div className="h-full flex items-center py-3 px-3 w-1/4">
                                    <img src="https://saprojects.in/assets/images/innerpage/icon/icon-15.svg" alt="" className="w-16 h-13 bg-[#F4F8EC] rounded-4xl  lg:px-1 lg:py-1 " />
                                </div>
                                <div>

                                    <h2 className="text-3xl font-semibold">Marketing Strategy</h2>
                                    <p className="py-3 text-[#797E88]">StratAlign Advisors partners with governments, developers and institutional investors to translate strategic intent into bankable, sustainable infrastructure outcomes.</p>
                                </div>
                            </div>
                        </div>
                        <button className="px-7 py-3 bg-black text-white font-medium bg-[#F4F8EC] hover:bg-[#E3572B] transition-colors duration-300 flex px-2">
                           <Link className="" to="/about">More About Us</Link>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className=" ml-2 size-6 w-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>  </button>
                    </div>
                </div>
            </div>
        </div>
    )   
}
import SectionHeading from "../../Shared/UI/SectionHeading"
import { Link } from "react-router-dom"

export default function CommitmentSection(){
    return(
        <div className="lg:w-full ">
            <div className="lg:max-w-4/5 mx-auto space-y-8 lg:flex   py-42 " >
                <div className="  px-12" >
                    <SectionHeading eyebrow="Our Commitment ___" title="Handholding Support — From Land to Operations"></SectionHeading>
                    <p className="text-gray-500 mb-8">Your success is our mission. As trusted advisors, we walk with you from concept and land aggregation through approvals, execution and operations — turning strategy into on-ground outcomes.</p>
                    <button className="px-5 py-3 bg-black text-white my-5 hover:bg-[#E3572B] transition-colors duration-300 flex px-2">
              <Link className="" to="/contact">Request a call back </Link>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className=" ml-2 size-6 w-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </button>
                </div>
                <div>
                    <img src="https://saprojects.in/assets/images/innerpage/gallery/biz-img1.jpg" alt="" className="w-220" />
                </div>
            </div>
        </div>
    )
}
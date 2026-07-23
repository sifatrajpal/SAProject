
import { Link } from "react-router-dom";
export default function HomeHero(){
    return(
        <div className="w-full ">
            <div className="lg:max-w-5/6 mx-auto flex flex-col lg:flex-row lg:justify-between items-center">
                <div className="text-center lg:text-left mt-12 lg:mt-22 w-full lg:w-200 space-y-6 px-4 lg:px-12">

                    <h3 className="text-[#f5b942] font-medium py-7">Strategic Advisory & Infrastructure Consulting</h3>
                    <h1 className="font-bold text-3xl lg:text-5xl text-[#ffffffd1]">Strategic Infrastructure Advisory for Future‑Ready Growth</h1>
                
                    <p className="text-white">We help industries, governments, investors and institutions transform ideas into sustainable infrastructure investments — through strategy, feasibility, planning, approvals and full project lifecycle support.</p>
                    <button className="py-3 px-5 bg-[#C2DF93] text-black font-medium mr-2">
                        <Link to="/service">Explore Services</Link>    
                    </button>
                    <button className="py-3 px-5 bg-[#C2DF93] text-black font-medium ">
                        <Link to = "/contact">Talk to Our Experts. </Link>    
                    </button>
                </div>
                <div className="px-7 py-7 text-left w-90 space-y-3 backdrop-blur-sm  lg:h-fit my-12 lg:my-32 border border-white lg:w-90 mx-14 lg:mx-0 text-center">
                    <div className="text-white ">
                        <div className="font-bold text-xl">Since 2023</div>
                        <span className="block font-medium">Trusted Advisory Heritage</span>
                    </div>
                    <div className="">
                        <p className="text-[#ffffffd1]">Partnering with governments, developers and institutional investors to deliver bankable, sustainable infrastructure across India.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
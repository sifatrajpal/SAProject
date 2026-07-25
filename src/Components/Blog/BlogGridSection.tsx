import BlogContent from "../../Shared/UI/BlogContent";
import { Link } from "react-router-dom";
export default function BlogGridSection(){
    return(
        <div className=" w-full ">
            <div className=" text-center lg:max-w-4/5 mx-auto    text-center">
                <div className="lg:flex py-18  ">

                    <div  className="border mx-2 my-2 border-slate-300">
                        <div className=" flex flex-col items-center">
                            <img  className="h-80 w-100  py-5 "  src= "https://saprojects.in/assets/images/innerpage/blog/blog-grid3.jpg" alt=""/>
                        </div>
                        <BlogContent eyebrow="Urban Development"authorName="StratAlign Insights" readTime="7 min read" title="The Future of Urban Infrastructure: Sustainable, Digital and Integrated" description="Modern urban infrastructure requires integrated planning, digital monitoring, sustainability strategies and long-term implementation frameworks." link="Read More ->"></BlogContent>
                    </div >
                    <div className="border mx-2 my-2 border-slate-300">
                        <div className="flex flex-col items-center ">
                            <img  className="h-80 w-100 py-5"  src= "https://saprojects.in/assets/images/innerpage/blog/blog-grid3.jpg" alt=""/>
                        </div>
                        <BlogContent eyebrow="Urban Development"authorName="StratAlign Insights" readTime="7 min read" title="The Future of Urban Infrastructure: Sustainable, Digital and Integrated" description="Modern urban infrastructure requires integrated planning, digital monitoring, sustainability strategies and long-term implementation frameworks." link="Read More ->"></BlogContent>
                    </div>
                    <div  className="border mx-2 my-2 border-slate-300">
                        <div className=" flex flex-col items-center">
                            <img  className="h-80 w-100 py-5"  src= "https://saprojects.in/assets/images/innerpage/blog/blog-grid3.jpg" alt=""/>
                        </div>
                        <BlogContent eyebrow="Urban Development"authorName="StratAlign Insights" readTime="7 min read" title="The Future of Urban Infrastructure: Sustainable, Digital and Integrated" description="Modern urban infrastructure requires integrated planning, digital monitoring, sustainability strategies and long-term implementation frameworks." link="Read More ->"></BlogContent>
                    </div>
                </div>
                <button className="my-9 bg-[#063232] text-white py-4 px-6 hover:bg-[#E3572B] transition-colors duration-300  px-2">
                    <div className="flex">

                        <Link className="" to="/contact">Discuss your project with  </Link>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className=" ml-2 size-6 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                        </svg>
                    </div>
                </button>
                
            </div>
        </div>
    )
}
import { Link } from "react-router-dom";
import SectionHeading from "../../Shared/UI/SectionHeading";
import BlogContent from "../../Shared/UI/BlogContent";


export default function ReadOurBlog(){

    const BlogDetail = [
        {
            authorName: "Insights",
            readTime: "June 17",
            title: "Designing India's Next Generation Industrial Parks",
            description: "Perspectives from our advisory practice on strategy, infrastructure and sustainable development.", 
            link: "Read More",
            image: "https://saprojects.in/assets/images/home-one/blog/blog-img1.jpg",
        }, 
        {
            authorName: "Insights",
            readTime: "June 17",
            title: "Designing India's Next Generation Industrial Parks",
            description: "Perspectives from our advisory practice on strategy, infrastructure and sustainable development.", 
            link: "Read More",
            image: "https://saprojects.in/assets/images/home-one/blog/blog-img1.jpg",
        }, 
        {
            authorName: "Insights",
            readTime: "June 17",
            title: "Designing India's Next Generation Industrial Parks",
            description: "Perspectives from our advisory practice on strategy, infrastructure and sustainable development.", 
            link: "Read More",
            image: "https://saprojects.in/assets/images/home-one/blog/blog-img1.jpg",
        }, 
    ]


    return(
        <div className="w-full py-5 px-5 lg:py-22   border ">
            <div className=" mx-auto  flex flex-col items-center lg:flex lg:flex-row lg:max-w-3/4 ">
                <div className=" lg:w-2/3 py-6 text-center">
                    <SectionHeading eyebrow="READ OUR BLOG___" title="Insights & Updates"></SectionHeading>
                    <button className="py-3 px-5 text-white bg-black"><Link to={"/blog"}>View All Insight</Link></button>
                </div>

                <div className="space-y-5 w-5/6">

                    {BlogDetail.map((Blog) =>{
                        return(

                            <div className="lg:flex border border-slate-300 py-5 px-5">

                                <img src={Blog.image} alt="" className="lg:w-50 " />
                                <div className="">
                                    <BlogContent authorName={Blog.authorName} readTime={Blog.readTime} title={Blog.title} description={Blog.description} link={Blog.link}></BlogContent>
                                </div>
                            </div>
                        )
                    })}
                </div>
                    



            </div>
        </div>
    )
}
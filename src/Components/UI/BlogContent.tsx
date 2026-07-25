
type BlogType = {
    eyebrow?: string,
    readTime: string,
    authorName: string,
    title: string,
    description: string, 
    link: string;

}
export default function BlogContent({eyebrow, readTime, authorName, title, description, link}: BlogType){
    return(
        <div className="space-y-3">   
            <h4 className="text-sm text-yellow-500 font-semibold  ">{eyebrow}</h4>
            <div className="flex  justify-center space-x-3   "> 
                <p className="text-[#797E88]">{authorName} </p>
                <p>|</p>
                <p className="text-[#797E88]">{readTime}</p>
            </div>
            <div className="space-y-3">
                <h3 className="font-semibold  text-2xl text-black ">{title}</h3>
                <p className="text-[#797E88]">{description}</p>
            </div>
            <button className="font-bold text-md ">{link}</button>
        </div>
    )
}
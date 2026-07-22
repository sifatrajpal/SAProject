import SectionHeading from "../UI/SectionHeading"
import IconCard from "../UI/IconCard"
export default function OurServices(){

    type Feature = {
        title: string;
        description: string;
        icon: string;
        layout: "icon-first" | "title-first";
        link: string;
    };

    const features: Feature[] = [
        { title: "Quick solutions", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg", layout:'icon-first', link:'learnMore' },
        { title: "Strategic planning", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Expert advice", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
        { title: "Efficient operations", description: "Demand assessment, competitive analysis and market sizing to validate every opportunity.", icon: "https://saprojects.in/assets/images/home-one/icon/icon1.svg" , layout:'icon-first', link:'learnMore'},
    ];



    return (
        <div className="w-full py-6 bg-[#F6F6F666]">
            <div className="lg:max-w-4/5 mx-auto lg:flex flex-col items-center justify-center text-center">

                <SectionHeading eyebrow="OUR SERVICES ___" title="Our Core Advisory Services"></SectionHeading>

                    <div className=" lg:grid lg:grid-cols-4 lg:gap-7 mx-4 my-4">

                        {features.map((feature) =>{
                            return(
                                <div className="px-4 py-4  bg-[#F4F8EC] border border-slate-300 mt-7    ">
                                    <IconCard title={feature.title} description={feature.description} icon={feature.icon} layout={feature.layout} link={feature.link}></IconCard>
                                </div>
                            )
                        })}
                    </div>

            </div>
        </div>
    )
}
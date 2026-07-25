import SectionHeading from "../../Shared/UI/SectionHeading";
import IconCard from "../../Shared/UI/IconCard"



type Feature = {
    title: string;
    description: string;
    icon: string;
    layout: "icon-first" | "title-first";
    link: string;
};

type OurServicesProps = {
  services: Feature[];
  columns?: number; // optional: 4 for Home, could differ elsewhere
};


export default function OurServices({services} : OurServicesProps){





    return (
        <div className="w-full lg:px-26 lg:py-26  px-5 py-4 bg-[#F6F6F666] ">
            <div className="lg:max-w-4/5 mx-auto lg:flex flex-col items-center justify-center text-center ">

                <SectionHeading eyebrow="OUR SERVICES ___" title="Our Core Advisory Services"></SectionHeading>

                    <div className=" lg:grid lg:grid-cols-4 lg:gap-7 lg:mx-4 lg:my-4 ">

                        {services.map((feature) =>{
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
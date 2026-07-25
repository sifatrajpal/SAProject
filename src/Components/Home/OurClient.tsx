import SectionHeading from "../../Shared/UI/SectionHeading";

export default function OurClient(){


  const logos = [
   "https://saprojects.in/assets/images/clients/client-21.png",
   "https://saprojects.in/assets/images/clients/client-06.png",
   "https://saprojects.in/assets/images/clients/client-13.png",
   "https://saprojects.in/assets/images/clients/client-18.png",
   "https://saprojects.in/assets/images/clients/client-20.png"
  ];


    return(
        <div className="py-8 px-4 lg:px-12 lg:py-22 text-center">
            <SectionHeading eyebrow="Trusted By__" title="Our Clients & Partners"></SectionHeading>
            <div className="w-full overflow-hidden bg-gray-50 py-8">
                <div className="flex gap-8 w-fit animate-scroll">
                    {[...logos, ...logos].map((logo, i) => (
                    <div key={i} className="bg-white p-6  w-40 h-24 flex items-center justify-center">
                        <img src={logo} alt="" className="max-h-10 object-contain" />
                    </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
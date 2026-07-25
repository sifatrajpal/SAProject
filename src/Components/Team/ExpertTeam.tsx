import SectionHeading from "../../Shared/UI/SectionHeading";
import { Building2 } from "lucide-react";
export default function ExpertTeam(){

// ui/ProfessionDescription.tsx
function ProfessionDescription({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col items-center text-center gap-3  hover:border-[#E3572B] transition-colors duration-300">
        <div className="bg-[#C89B3C1F] w-12 h-12 rounded-3xl ">
            <Icon className="text-yellow-600 my-3 mx-3  " size={24} />
        </div>
      <h4 className="font-medium">{title}</h4>
    </div>
  );
}


    return(
        <div className=" w-full bg-[#F7F8FB]">
            <div className="lg:max-w-2/3 mx-auto ">
                <div className="flex flex-col items-center justify-center text-center py-8 pt-10">
                    <SectionHeading eyebrow="Extended Expert Team" title="A Multidisciplinary Advisory Bench"></SectionHeading>
                    <p className="text-[#5B6478] lg:px-30 px-12">
                        StratAlign Advisors is supported by a multidisciplinary team of professionals and strategic collaborators with diverse expertise across infrastructure advisory, planning, finance, architecture, project management, sustainability and technology-enabled monitoring.
                    </p>
                </div>
                <div className="lg:grid lg:grid-cols-4 lg:gap-6 px-2 py-2 space-y-5  ">
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                   <ProfessionDescription icon={Building2} title="Infrastructure Experts" />
                </div>
            </div>
        </div>
    )
}
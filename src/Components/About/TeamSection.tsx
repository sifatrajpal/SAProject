
import TeamMemberCard from "../../Shared/UI/TeamMemberCard"

export default function TeamSection(){
    return(
        <div className="lg:w-full bg-[#063232] py-12 px-12">
            <div className="lg:max-w-3/4 mx-auto  flex flex-col items-center justify-center">
                <div className="text-center my-8 ">
                    
                    <h3 className="text-[#C89B3C] font-medium text-2xl">Leadership Team ___</h3>
                    <h4 className="text-4xl font-semibold text-white ">Principals Behind StratAlign Advisors</h4>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 w-full">
                    <TeamMemberCard photo="	https://saprojects.in/assets/images/stratalign/srikanth.jpg" name="Tirluka Srikanth" role="Co-Founder & Director" bio="Pradeep is an engineer with a Master's in Infrastructure Management and 14+ years across public and private sectors — including assignments with multilateral funding agencies, central and state governments, urban local bodies and infrastructure organisations." email="skr@infraconservices.com" phone="+91 90100 91144"></TeamMemberCard>
                    <TeamMemberCard photo="	https://saprojects.in/assets/images/stratalign/srikanth.jpg" name="Tirluka Srikanth" role="Co-Founder & Director" bio="Pradeep is an engineer with a Master's in Infrastructure Management and 14+ years across public and private sectors — including assignments with multilateral funding agencies, central and state governments, urban local bodies and infrastructure organisations." email="skr@infraconservices.com" phone="+91 90100 91144"></TeamMemberCard>
                    <TeamMemberCard photo="	https://saprojects.in/assets/images/stratalign/srikanth.jpg" name="Tirluka Srikanth" role="Co-Founder & Director" bio="Pradeep is an engineer with a Master's in Infrastructure Management and 14+ years across public and private sectors — including assignments with multilateral funding agencies, central and state governments, urban local bodies and infrastructure organisations." email="skr@infraconservices.com" phone="+91 90100 91144"></TeamMemberCard>
                </div>
            </div>
        </div>

    )
}
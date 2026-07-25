import { Link } from "react-router-dom";
import IconCard from "../../Shared/UI/IconCard";
import SectionHeading from "../../Shared/UI/SectionHeading";

export default function AboutIntro() {
  return (
    <div className="flex flex-col md:flex-row gap-12 mx-8 pr-9 pl-4 py-16  md:mx-auto lg:mx-42  lg:pt-18   ">
        <div className="  ">
            <IconCard
            title="Our Mission"
            description="Optimize expense tracking across platforms, & product lines using multiple cards."
            icon="https://saprojects.in/assets/images/innerpage/icon/icon1.svg"
            layout="icon-first"
            />
            <IconCard
            title="Our Vision."
            description="Optimize expense tracking across platforms, & product lines using multiple cards."
            icon="https://saprojects.in/assets/images/innerpage/icon/icon2.svg"
            layout="icon-first"
            />
        </div>
        <div className=" space-y-7">
            <SectionHeading eyebrow="ABOUT US ___" title="Strategy. Infrastructure. Transformation." />
            <p className="text-gray-500 mt-6">
            Your success is our mission. As business advisors, we offer expert guidance, unlocking your potential for growth and profitability
            </p>
            <p className="text-gray-500 mt-4">
            Our mission is to empower on businesses off all sizes to thrive business ever changes is marketplaces. We are all committee the delivering in exceptional value markets strategic innovative.Transform your business with our ransforative consulting solutions.
            </p>
            <button
            className="inline-block bg-gray-900 text-white text-sm font-semibold px-6 py-4 mt-6 hover:bg-[#E3572B] transition-colors duration-300"
            >
              <Link to="/contact">REQUEST A CALL BACK →</Link>
            
            
            </button>
        </div>
    </div>
  );
}
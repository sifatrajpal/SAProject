import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import SectionHeading from "../../Shared/UI/SectionHeading";

export default function AboutTeaser() {
  const checklist = [
    "Advisory across the full project lifecycle",
    "Sustainable, technology-driven solutions",
    "Trusted by governments & institutional investors",
  ];

  return (
    <div className="w-full px-5 py-12 lg:px-26 lg:py-24">
      <div className="lg:max-w-5/6 mx-auto lg:flex lg:gap-16 lg:items-center">
        <div className="lg:w-1/2">
          <img
            src="	https://saprojects.in/assets/images/stratalign/about-main.jpg"
            alt="Team reviewing infrastructure plans"
            className="w-full h-64 lg:h-full object-cover"
          />
        </div>

        <div className="lg:w-1/2 mt-8 lg:mt-0">
          <SectionHeading eyebrow="ABOUT ___" title="Building Strategic Infrastructure. Creating Lasting Impact." />
          <div className="lg:flex lg: space-x-6">

            <div className="lg:flex items-end lg:items-start lg:flex-col  gap-4 mb-6">
              <h3 className="text-6xl lg:text-7xl font-bold">2023</h3>
              <span className="text-lg font-medium mb-2">Established</span>
            </div>

            <div className="hideen lg:border border-slate-200"></div>

            <div className="">

              <p className="text-gray-500 mb-6">
                StratAlign Advisors is a strategic advisory and infrastructure consulting firm delivering end-to-end services across Industrial Infrastructure, Tourism, Urban Development, ESG and Utilities — built on advisory credentials established through InfraCon Services since 2020.
              </p>

              <div className="space-y-3 mb-8">
                {checklist.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-gray-900 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="inline-block bg-gray-900 text-white text-sm font-semibold px-6 py-4">
                DISCOVER STRATALIGN →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import SectionHeading from "../../Shared/UI/SectionHeading";
import IconCard from "../../Shared/UI/IconCard";
import { Link } from "react-router-dom";

export default function AboutSession() {
  return (
    <div className="w-full   items-center">
      <div className="max-w-4/5 mx-auto  flex justify-center items-center ">
        <div className="lg:flex py-8 ">
          <div className=" px-2  ">
            <SectionHeading
              eyebrow="About Us "
              title="A broad spectrum of services across the project lifecycle."
            ></SectionHeading>
            <p>
              Your success is our mission. As business advisors, we offer expert
              guidance, unlocking your potential for growth and profitability
            </p>
            <button className="px-5 py-3 bg-black text-white my-5 hover:bg-[#E3572B] transition-colors duration-300 flex px-2">
              <Link className="" to="/contact">Request a call back </Link>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className=" ml-2 size-6 w-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </button>
          </div>
          <div className="lg:grid lg:grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            <IconCard
              title="Expert Advisor"
              icon="https://saprojects.in/assets/images/innerpage/icon/icon7.svg"
              description="Domination. At the end of the day, going forward, a new normal"
              layout="icon-first"
            ></IconCard>
            <IconCard
              title="Expert Advisor"
              icon="	https://saprojects.in/assets/images/innerpage/icon/icon8.svg"
              description="Domination. At the end of the day, going forward, a new normal"
              layout="icon-first"
            ></IconCard>
            <IconCard
              title="Expert Advisor"
              icon="	https://saprojects.in/assets/images/innerpage/icon/icon9.svg"
              description="Domination. At the end of the day, going forward, a new normal"
              layout="icon-first"
            ></IconCard>
            <IconCard
              title="Expert Advisor"
              icon="	https://saprojects.in/assets/images/innerpage/icon/icon10.svg"
              description="Domination. At the end of the day, going forward, a new normal"
              layout="icon-first"
            ></IconCard>
          </div>
        </div>
      </div>
    </div>
  );
}

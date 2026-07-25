import SectionHeading from "../../Shared/UI/SectionHeading";

type Step = { number: string; title: string };

export default function ProcessSection() {
  const steps: Step[] = [
    { number: "01", title: "Discovery & Consultation" },
    { number: "02", title: "Strategy & Feasibility" },
    { number: "03", title: "Execution & Lifecycle Support" },
  ];

  return (
    <div className="w-full bg-[#F4F8EC] px-5 py-16 lg:px-26 lg:py-24 lg:flex ">
      <div className="lg:max-w-2/5">
        <SectionHeading
          eyebrow="HOW ITS WORKS ___"
          title="Transforming Ideas Into Investments"
        />
      </div>

        <div className="lg:max-w-2/3 border-t border-gray-200 space-y-4 ">
            {steps.map((step) => (
            <div
                key={step.number}
                className=" border slg:border-b border-gray-200 py-8 px-4 flex items-center gap-6"
            >
                <span className="text-sm font-semibold text-gray-400">
                {step.number}
                </span>
                <h4 className="text-2xl font-semibold">{step.title}</h4>
            </div>
            ))}
        </div>
        <div className="hidden lg:block lg:px-5 ">
            <h4 className="text-2xl">Projects advised across India</h4>
            <p className="font-bold text-5xl mt-12"> 50+</p>
        </div>
    </div>
  );
}

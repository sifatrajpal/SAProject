
import SectionHeading from "../../Shared/UI/SectionHeading"
import IconCard from "../../Shared/UI/IconCard"

export default function FeaturesSection(){
    return (
        <div className="border-t-slate-200 flex flex-col lg:flex-row bg-[#F4F8EC] mx-5 ">
            <div className="text-center py-28 lg:max-w-5/6 mx-auto ">

                <SectionHeading eyebrow="OUR UNIQUE FEATURES ___" title="Our Approach & Differentiators"></SectionHeading>
                <div className="  border-t-slate-200 lg:flex   space-y-5">
                    <div className="bg-[#F4F8EC]">
                        <IconCard
                        title="Quick solutions"
                        description="Our consultancy excels in providing quick solutions tailored to your business challenges"
                        icon="https://saprojects.in/assets/images/innerpage/icon/icon3.svg"
                        layout="title-first"
                        />
                        <IconCard
                        title="Strategic planning"
                        description="Our consultancy excels in providing quick solutions tailored to your business challenges"
                        icon="https://saprojects.in/assets/images/innerpage/icon/icon4.svg"
                        layout="title-first"
                        />
                        <IconCard
                        title="Expert advice"
                        description="Our consultancy excels in providing quick solutions tailored to your business challenges"
                        icon="https://saprojects.in/assets/images/innerpage/icon/icon5.svg"
                        layout="title-first"
                        />
                        <IconCard
                        title="Efficient operations"
                        description="Our consultancy excels in providing quick solutions tailored to your business challenges"
                        icon="https://saprojects.in/assets/images/innerpage/icon/icon6.svg"
                        layout="title-first"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
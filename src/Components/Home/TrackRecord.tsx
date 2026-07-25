import SectionHeading from "../../Shared/UI/SectionHeading";

export default function TrackRecord() {
  return (
    <div className="w-full bg-[#0d1f1f] px-6 py-36 lg:px-26 lg:py-54 bg-[#063232]">
      <div className="lg:max-w-3/5 text-white ">
        <SectionHeading
          eyebrow="TRACK RECORD ___"
          title="Trusted by Industry Leaders Across India"
        />
        <p className="text-gray-300 mt-6 ">
          From integrated industrial parks and logistics hubs to government DPRs and tourism master plans — we have shaped infrastructure outcomes for governments, developers and institutional investors.
        </p>
      </div>
    </div>
  );
}
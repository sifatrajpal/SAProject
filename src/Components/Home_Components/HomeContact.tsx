import SectionHeading from "../../Shared/UI/SectionHeading";

export default function HomeContact() {
  return (
    <div className="w-full px-5 py-16 lg:px-26 lg:py-24 bg-[#063232]">
      <div className="lg:max-w-3/5 mx-auto text-white ">
        <SectionHeading eyebrow="CONTACT US ___" title="Connect to Accelerate Your Business"   />
        <p className="text-gray-300 -mt-6 mb-10 mt-8 px-4 ">
          Need help with a project or have a question about our work? We're here for you
        </p>

        <form className="space-y-8">
          {["Name", "Phone No", "Email Address", "Subject"].map((label) => (
            <div key={label}>
              <label className="text-gray-300 text-sm block mb-2">{label} *</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-white pb-2"
              />
            </div>
          ))}

          <div>
            <label className="text-gray-300 text-sm block mb-2">Message *</label>
            <textarea
              rows={3}
              className="w-full bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-white pb-2 resize-none"
            />
          </div>

          <button type="submit" className="bg-[#C2DF93] text-black font-semibold px-6 py-4 flex items-center gap-2">
            SEND MESSAGE →
          </button>
        </form>
      </div>
    </div>
  );
}
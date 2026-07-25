    import { MapPin, Phone, Clock } from "lucide-react";

    export default function OurContact(){
        return(
            <div className="w-full  py-18 ">
                <div className="lg:max-w-4/5 mx-auto text-center ">
                    <h3 className="text-6xl font-semibold ">Our Contact Information </h3>
                    <div className=" px-6    space-y-5 lg:flex space-x-8 py-12">
                        <div className="border border-slate-200  py-4 pl-8 flex justify-center lg:items-center  flex-2">
                            <div className="bg-[#F4F8EC] p-4 h-fit">
                                <MapPin size={28} />
                            </div>
                            <div className="space-y-2 text-left px-8">
                                <h3 className="font-semibold text-2xl">Our Address </h3> 
                                <p className="text-[#797E88]">Level 6, Awfis, N Heights, Plot 38, Phase II, Siddiq Nagar, Hitech City, Hyderabad, Telangana - 500 081</p>
                            </div>
                        </div>
                        <div className="border border-slate-200  py-4 pl-8 flex items-center flex-2">
                            <div className="bg-[#F4F8EC] p-4 h-fit">
                                <Phone size={28} />
                            </div>
                            <div className="space-y-2 text-left px-8">
                                <h3 className="font-semibold text-2xl">Contact Number</h3>
                                <p className="text-[#797E88]">Mobile: +91 80195 96826 Email: info@saprojects.in</p>
                            </div>
                        </div>
                        <div className="border border-slate-200 py-4  pl-8 flex items-center flex-2">
                            <div className="bg-[#F4F8EC] p-4 h-fit">
                                <Clock size={28} />
                            </div>
                            <div className="space-y-2 text-left px-8 ">
                                <h3 className="font-semibold text-2xl">Office Hours</h3>
                                <p className="text-[#797E88]">Mon - Sat: 9:00 - 18:00 Sunday: Closed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
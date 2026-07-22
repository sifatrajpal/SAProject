
    import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
    import { Send } from "lucide-react";

    export default function Footer() {
        return (
            <div>

                <div className=" bg-[#063232]">
                    <div className="max-w-4/5 mx-auto flex flex-col lg:flex-row py-16 lg:py-32 gap-10 lg:gap-0">
                        <div className="lg:border-r border-slate-300 space-y-4 px-4 w-full lg:w-auto">
                            <div>
                                <img src="https://saprojects.in/assets/images/innerpage/logo/logo-white.png" alt="StratAlign Advisors logo" className="w-32 h-17 brightness-0 invert"
                                />
                            </div>
                            <p className="text-white"> Sign up to searing weekly newsletter to get the latest updates</p>
                            <div className="border-b border-slate-300 pb-4 flex justify-between">

                                <input type="text" placeholder="Enter Email Address" className="text-slate-300"/>
                                <button><Send className="text-[#C2DF93]"></Send></button>
                            </div>
                        
                        </div>
                        <div className="px-4 lg:px-22 w-full">


                            <div className="text-white font-semibold text-4xl py-12 ">
                                Let's talk business ?
                            </div>
                            <div className="py-12 border-t border-slate-300 flex flex-col lg:flex-row gap-8 lg:gap-0">  
                                <div className="px-8">
                                    <h2  className="text-[#FFFFFFB3] font-medium   py-2">Corporate office</h2>
                                    <div className=" border-b border-[#C2DF93] w-15"></div>
                                    <p className="text-white py-2">Level 6, Awfis, N heights, Plot 38, Phase II, Siddiq Nagar</p>
                                    <p className="text-white">+91 80195 96826</p>
                                </div>
                                <div className="px-8">
                                    <h2 className="text-[#FFFFFFB3]  py-2">Get in Touch</h2>
                                    <div className=" border-b border-[#C2DF93] w-15"></div>
                                    <p className="text-white py-2">+91 90100 91144</p>
                                    <p className="text-white">info@saprojects.in</p>
                                </div>
                                <div className="lg:ml-8 text-white font-semibold px-8">
                                    <h2>Follow US:</h2>
                                <div className="flex gap-3 py-2">
                                    <div className="bg-white/10 rounded-full p-2 hover:bg-[#C2DF93] transition-colors duration-300"><FaFacebookF size={16} className="text-white" /></div>
                                    <div className="bg-white/10 rounded-full p-2 hover:bg-[#C2DF93] transition-colors duration-300"><FaTwitter size={16} className="text-white" /></div>
                                    <div className="bg-white/10 rounded-full p-2 hover:bg-[#C2DF93] transition-colors duration-300"><FaLinkedinIn size={16} className="text-white" /></div>
                                    <div className="bg-white/10 rounded-full p-2 hover:bg-[#C2DF93] transition-colors duration-300"><FaPinterestP size={16} className="text-white" /></div>
                                </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-[#0A4646] flex flex-col lg:flex-row items-center w-full justify-center gap-3 lg:gap-0 px-4 py-4 text-center">
                    <div className="text-white">
                        © All copyright 2025 by StratAlign Advisors · Designed and developed by <span className="text-yellow-500">INSPIRE WAVE</span>
                    </div>
                    <div className="lg:pl-22">
                        <div className="">
                            <a href="" className="text-white px-7 hover:text-[#C2DF93] transition-colors duration-300">Terms & Condition</a>
                            <a href="" className="text-white hover:text-[#C2DF93] transition-colors duration-300">Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
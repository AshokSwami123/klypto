import React from "react";
import download from "../assets/download.png";

import TrendSpider from "../assets/TrendSpider-desktop-app.png";

const DownloadeApp = () => {
    return (
        <section>
            <div className="container my-12">
                {/* Heading */}
                <h2 className="text-white text-2xl md:text-3xl font-semibold mb-10">
                    Available on all your devices
                </h2>


                <div className="grid md:grid-cols-2  md:px-9 gap-8">
                    <div className="bg-gray-900 rounded-lg pt-8 px-8 flex flex-col items-center text-center">
                        <div className="flex flex-col items-">
                            <h3 className="text-white text-xl font-semibold mb-4">Mobile Apps</h3>
                            <p className="text-gray-300 mb-6 max-w-sm">
                                Take Klypto with you anywhere you go with our native Android and iPhone applications.
                            </p>
                        </div>
                        <img src={download} alt="Mobile Preview" className=" flex align-bottom" />
                    </div>

                    {/* Desktop Access */}
                    <div className="bg-gray-900 rounded-lg pt-8 px-8 flex flex-col items-center text-center">
                        <h3 className="text-white text-xl font-semibold mb-4">Desktop Access</h3>
                        <p className="text-gray-300 mb-6 max-w-sm">
                            Quickly pop-up a live chart from Klypto anytime you come across a symbol on the web.
                        </p>
                        <a href="#" className="px-14 py-2.5 bg-[#5DD39E] text-[#1E2022] font-semibold rounded-sm">Launch</a>
                        <img src={TrendSpider} alt="Desktop Preview" className="w-72 md:w-80 mt-8" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DownloadeApp;
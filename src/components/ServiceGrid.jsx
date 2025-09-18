import React from 'react'
import { ServiceGridContent } from "../data/data";
import arrow from "../assets/arrow.svg";

export default function ServiceGrid() {
    return (
        <div className="container mt-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {
                    ServiceGridContent.map((items) => {
                        return <div key={items.id} className="bg-[#222222CF] text-center p-12 rounded-xl shadow-md text-white">
                            <div className="flex justify-center mb-4 ser_img">
                                <img src={items.iconsrc} alt="Setting" />
                            </div>
                            <h2 className="text-xl font-bold mb-2">{items.title}</h2>
                            <p className="text-[15px] font-normal opacity-65 pb-4">{items.description}</p>
                            <a href={items.url} className='font-semibold flex items-center justify-center gap-2'>Explore more <i className='h-4 w-4 flex items-center justify-center rounded-2xl mt-1' style={{ backgroundColor: items.arrowColor }}><img src={arrow} alt="" /></i></a>
                        </div>
                        
                    })
                }
            </div>



            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:p-12 rounded-xl shadow-md text-white mt-6 bg-[#222222CF] bg-gradient-to-b from-[#222222CF] via-[#262724] to-[#424633] border-b-8 border-[#DAEF85]">

                {/* Left Column */}
                <div className="rounded-2xl p-6 text-center text-white flex flex-col justify-center">
                    <div className="flex justify-center mb-4 ser_img">

                        <img src="src/assets/icon/service-grid/service-grid-7.svg" alt="icon" className="" />

                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">
                        Chat with Sidekick, your AI-powered trading assistant
                    </h2>
                    <p className="text-sm md:text-base leading-relaxed mb-4 opacity-65">
                        Klypto Sidekick is the only AI designed specifically for investors.
                        It is an advanced chatbot designed to help you navigate the markets,
                        analyze charts, gather context and get more done, faster. Ask it anything!
                    </p>
                    <a href="/" className='font-semibold flex items-center justify-center gap-2'>Explore more <i className='h-4 w-4 flex items-center justify-center rounded-2xl mt-1 bg-[#DAEF85]'><img src={arrow} alt="" /></i></a>

                </div>

                {/* Right Column */}
                <div className="rounded-2xl p-6 flex justify-center items-center">
                    <img src="src/assets/service/sidekick-ai-trading-assistant.png" alt="illustration" className="max-w-full h-auto rounded-lg" />
                </div>
            </div>
            {/* gfgfghgjhj */}

        </div>


    )
}
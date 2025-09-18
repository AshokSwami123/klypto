import React from "react";
import { PriceCardData } from "../data/data";

export default function PriceCard() {
    return (
        <section className="text-white py-12 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
                {/* Marquee Wrapper */}
                <div className="flex gap-6 animate-scroll">
                    {
                        PriceCardData.map((item) => {
                            return <div key={item.id} className="flex justify-between items-center gap-2 bg-[#1c1c1c] rounded-xl p-[12px] shadow-md min-w-[250px]">
                                {/* Left: Logo */}
                                <div className="flex-shrink-0 flex gap-3 items-center">
                                    <img src={item.icon} alt={item.title} className="h-10 w-10" />
                                    <span>{item.brand}</span>
                                </div>

                                {/* Right: Content */}
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold">{item.title}</span>
                                    <span
                                        className={`text-base font-bold ${item.value.startsWith("-")
                                            ? "text-red-400"
                                            : "text-green-400"
                                            }`}
                                    >
                                        {item.value}
                                    </span>
                                </div>
                            </div>

                        })
                    }
                </div>
            </div>
        </section>



    );
}
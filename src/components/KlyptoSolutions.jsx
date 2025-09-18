import React from "react";

import { Solutions } from "../data/data";


export default function KlyptoSolutions() {
    return (
        <section>
            <div className="container">
                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-semibold">
                        Explore Klypto solutions by use case
                    </h2>
                    <a
                        href="#"
                        className="text-sm text-white hover:underline flex items-center gap-1"
                    >
                        VIEW ALL <span className="text-lg">•</span>
                    </a>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                    Solutions.map((Solution) => {
                        return <div
                            key={Solution.id}
                            className="bg-[#1a1a1a] rounded-xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                        >
                            <div className="mb-4"> <img src={Solution.icon} alt={Solution.title} className="h-10 w-10" /></div>
                            <h3 className="text-lg font-semibold mb-2 flex items-center gap-1">
                                {Solution.title} <span>›</span>
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {Solution.description}
                            </p>
                        </div>

                    })
                }
                </div>
            </div>
        </section>
    );
}
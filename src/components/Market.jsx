import React from 'react'

import searchBg from "../assets/icon/search-bg.svg";

function Market() {
    return (
        <div className='container'>
            <div className="text-white py-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* Left Box (8 columns) */}
                    <div className="md:col-span-7 bg-[#1a1a1a] p-6 rounded-lg flex flex-col items-center justify-center h-full text-center">
                        <h2 className="text-xl font-bold mb-2">
                            Market data & analytics preview
                        </h2>
                        <p className="text-gray-400 mb-4 text-sm">
                            Lookup any US listed security, ETF or ETN to view real-time charts, insider trading,
                            seasonality, and more for free!
                        </p>

                        {/* Search bar */}
                        <div className="flex items-center bg-white rounded-lg overflow-hidden w-full max-w-md pt-2 pb-2">
                            <span className="px-3 text-blue-900"><img src={searchBg} alt="icon" className="" /></span>
                            <input
                                type="text"
                                placeholder="Search here"
                                className="flex-1 p-2 text-black outline-none"
                            />
                        </div>

                        {/* Latest trends */}
                        <div className="mt-3 text-sm text-gray-400">
                            Latest trends:{" "}
                            <a href="#" className="text-blue-400 hover:underline">SPY</a>,{" "}
                            <a href="#" className="text-blue-400 hover:underline">QQQ</a>,{" "}
                            <a href="#" className="text-blue-400 hover:underline">IWM</a>,{" "}
                            <a href="#" className="text-blue-400 hover:underline">SOXL</a>,{" "}
                            <a href="#" className="text-blue-400 hover:underline">TQQQ</a>
                        </div>
                    </div>

                    {/* Right Box (4 columns) */}
                    <div className="md:col-span-5 bg-[#1a1a1a] p-6 rounded-lg items-center justify-center h-full text-center">
                        <h2 className="text-xl font-bold mb-2">Compare features</h2>
                        <p className="text-gray-400 mb-4 text-sm">
                            See how Klypto stacks up with other products.
                        </p>

                        <button className="bg-green-500 text-black font-semibold px-6 py-2 rounded-lg mb-4 ">
                            Compare
                        </button>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 items-center justify-center text-center">
                            {[
                                "Alphasense",
                                "Benzinga Pro",
                                "Bloomberg",
                                "Bookmap",
                                "Capital IQ",
                                "+22 others",
                            ].map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1 bg-white text-black rounded-full text-sm"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Market
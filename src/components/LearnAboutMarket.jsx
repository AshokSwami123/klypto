import React from "react";

import {articles} from "../data/data"

const LearnAboutMarket = () => {

    return (
        <section>
            <div className="container my-16">
                {/* Heading */}
                <h2 className="text-white text-2xl md:text-3xl font-semibold mb-10">
                    Learn about markets, investing & trading
                </h2>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6">

                    {
                        articles.map((article, index) => {
                            return <div
                            key={index}
                            className="bg-gray-900 rounded-lg p-6 shadow-md hover:shadow-lg transition"
                        >
                            <p className="text-xs text-gray-400 font-semibold mb-3 uppercase tracking-wide">
                                {article.category}
                            </p>
                            <h3 className="text-white text-lg font-semibold mb-4 leading-snug">
                                {article.title}
                            </h3>
                            <p className="text-gray-300 text-sm">{article.desc}</p>
                        </div>

                        })
                    }
                </div>

            </div>
        </section>


    );
};

export default LearnAboutMarket;
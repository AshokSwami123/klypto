import React from "react";

import { Productservices } from "../data/data"

export default function ProductService() {

    return (
        <div className="container my-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
                <h2 className="text-white text-2xl md:text-3xl font-bold">
                    Explore Klypto's Products & Services
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {
                    Productservices.map((service) => {
                        return <div
                        key={service.id}
                        className="bg-[#222222CF] p-6 rounded-xl shadow-md text-white pt-20"
                    >
                        <div className="mb-4 ser_img">
                            <img src={service.icon} alt={service.title} className="" />
                        </div>

                        <h2 className="text-xl font-bold mb-2">{service.title}</h2>

                        <p className="text-[15px] font-normal mb-4">{service.desc}</p>

                    </div>

                    })
                }
            </div>
        </div>
    );
}
import React from "react";
import { features } from "../data/data";

import ai from "../assets/icon/features/ai.svg";

export default function FeaturesSection() {
  return (
    <section className=" text-white py-8">
      <div className=" container max-w-8xl mx-auto px-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full">
            <img src={ai} alt="icon" className="" />
          </div>
        </div>

        <h2 className="text-xl md:text-2xl font-bold mb-10">
          Industry leading artificial intelligence, machine learning & automation capabilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {
            features.map((feature) => {
              return <div key={feature.id} className="bg-[#1c1c1c] rounded-md p-6 shadow-md relative">
                <div className="flex justify-center mb-3">
                  <img src={feature.icon} alt="icon" className="h-6 w-6 absolute top-[-10px] left-[30px]" />
                </div>
                <p className="text-sm pt-20">{feature.text}</p>
              </div>

            })
          }
        </div>
      </div>
    </section>
  );
}
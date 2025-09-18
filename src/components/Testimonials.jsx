import React from "react";
import { reviews } from "../data/data";

const Testimonials = () => {

  return (
    <section className="container">
      <div className="text-center">
        {/* Heading */}
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-12">
          What Investors Say About <br /> Our AI-Driven Insights
        </h2>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {
            reviews.map((review) => {
              return <div
              key={review.id}
              className="rounded-lg text-left shadow-md hover:shadow-lg transition"
            >

              <p className="text-gray-300 text-sm leading-relaxed border border-[#636466]-15 border-[1px] p-5 rounded-lg">
                {review.text}
              </p>
              <div className="flex items-center gap-4 mb-4 mt-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-white font-semibold">{review.name}</h3>
                  <p className="text-gray-400 text-sm">{review.role}</p>
                </div>
              </div>
            </div>

            })
          }
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
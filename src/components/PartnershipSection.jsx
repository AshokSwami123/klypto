import React from "react";

import { BrandLogos } from "../data/data";

const PartnershipSection = () => {
    return (
        <section className="overflow-hidden">
            <div className="container my-16">
                {/* Heading */}
                <h2 className="text-white text-2xl md:text-3xl font-semibold mb-8">
                    Built for retail, powerful enough for business
                </h2>

                {/* Scrolling Logos */}
                <div className="relative w-full overflow-hidden">
                    <div className="flex animate-scroll gap-6">
                        {
                            BrandLogos.map((BrandLogo) => {
                                return <div key={BrandLogo.id} className="bg-white px-6 py-3 rounded-md shadow-md flex items-center justify-center h-16 w-40 flex-shrink-0" >
                                <img
                                    src={BrandLogo.src}
                                    alt={BrandLogo.name}
                                    className="max-h-10 object-contain"
                                />
                            </div>

                            })
                        }
                    </div>
                </div>
            </div>

            {/* Tailwind custom animation */}
            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scroll 20s linear infinite;
        }
      `}</style>
        </section>
    );
};

export default PartnershipSection;
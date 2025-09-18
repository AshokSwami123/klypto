import { useState } from "react";
import { faqs } from "../data/data";
import arrow from "../assets/icon/arrow-2.svg";

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container my-16">
      <h2 className="text-white text-[80px] font-normal mb-8">FAQ</h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-300 shadow-sm py-4 cursor-pointer transition"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex items-center">
              {/* Arrow with rotate + scale animation */}
              <img
                src={arrow}
                alt={faq.question}
                className={`mr-4 w-6 h-6 transform transition-transform duration-500 ease-in-out ${
                  openIndex === index ? "rotate-0 scale-100"  : "rotate-[45deg] scale-80"
                }`}
              />

              <div className="flex items-center w-full justify-between">
                <h2 className="text-white text-lg font-medium">{faq.question}</h2>
                <span className="text-xl">{openIndex === index ? "-" : "+"}</span>
              </div>
            </div>

            {/* FAQ Answer with smooth transition */}
            <div
              className={`overflow-hidden transition-all duration-700 ease-linear ${
                openIndex === index
                  ? "max-h-40 opacity-100 mt-2"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-white pt-5">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

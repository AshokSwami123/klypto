import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import slide_1 from "../assets/slide-1.png";
import slide_2 from "../assets/slide-2.png";
import slide_3 from "../assets/slide-3.png";

import boxIcon from "../assets/box-icon.svg";

const images = [
    slide_1,
    slide_2,
    slide_3,
];

const HeroSection = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        cssEase: "ease-in-out",
        fade: true,
        arrows: false, // Optional: Hide arrows for cleaner look
    };

    return (
        <div className="container mx-auto mt-20">
            <div className="relative w-full overflow-hidden">
                <Slider {...settings}>
                    {images.map((img, index) => (
                        <div key={index} className="w-full">
                            <img
                                src={img}
                                alt={`Slide ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </Slider>

                {/* Content Overlay */}
                <div className="hero-content absolute w-full top-0 left-0 p-12">
                    <div className="subtitle flex items-center gap-3">
                        <img src={boxIcon} alt="" />
                        <span className="text-white">Loved by 20,000+ traders</span>
                    </div>
                    <div className="hero-content">
                        <h1>Replace All Your Trading Tools with One</h1>
                        <p>Game-changing technology built by traders, for traders. Get everything you need to uncover strategies,pinpoint opportunities, analyze assets, and time trades — all in one place.</p>

                        <div className="hero-cta md:flex gap-4 mt-8">
                            <div><a className="btn-primary" href="/">Explore Product</a></div>
                            
                            <div><a className="btn-secondary" href="/">Get Started Now</a></div>
                            
                            
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
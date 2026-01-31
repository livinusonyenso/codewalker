// RealStoriesCarousel.js
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Testimonial data - Update with real testimonials
const testimonials = [
  {
    quote: "The Breaking Into Tech guide gave me a clear roadmap. Within 3 months of following the strategies, I landed my first developer role!",
    name: "David O.",
    role: "Software Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
  },
  {
    quote: "The 90 Day Freedom System transformed how I run my business. I finally have systems that work without me micromanaging everything.",
    name: "Sarah M.",
    role: "Business Owner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
  },
  {
    quote: "The Discord community is worth every penny. The networking and support from like-minded people has been invaluable for my growth.",
    name: "Michael K.",
    role: "Tech Entrepreneur",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
  },
];


const RealStoriesCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-green-50 rounded-lg shadow-lg">
      <h2 className="text-center text-2xl font-bold text-green-600 mb-6">
        Success Stories from CODEwalker
      </h2>
      <Slider {...settings}>
        {testimonials.map((testimonial, index) => (
          <div key={index} className="flex justify-center">
            <div className="flex flex-col items-center bg-white rounded-lg p-6 shadow-md text-center transform hover:scale-105 transition-transform">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full border-4 border-green-500 mb-4 object-cover"
              />
              <p className="italic text-gray-700 mb-4">"{testimonial.quote}"</p>
              <p className="font-semibold text-green-600 text-lg">{testimonial.name}</p>
              <p className="text-gray-500 text-sm">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default RealStoriesCarousel;

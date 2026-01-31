import React, { useState, useEffect } from 'react';

// Sample testimonials - Update with real testimonials
const testimonials = [
  { name: 'David O.', text: 'The Breaking Into Tech guide was a game-changer for my career!', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { name: 'Sarah M.', text: 'The 90 Day Freedom System helped me scale my business efficiently.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { name: 'Michael K.', text: 'The Discord community is incredibly supportive and valuable!', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { name: 'Jennifer L.', text: 'Finally landed my dream tech job thanks to CODEwalker!', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { name: 'Chris P.', text: 'The actionable content made all the difference in my journey.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { name: 'Amanda R.', text: 'Best investment I made for my professional development!', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
];

function SimpleTestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-100 relative overflow-hidden">
      <h2 className="text-2xl font-bold text-center text-green-600 mb-4">What Our Community Says</h2>
      <div className="relative h-64 overflow-hidden">
        <div
          className="absolute inset-0 flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 w-full p-4">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <img src={testimonial.img} alt={`${testimonial.name} avatar`} className="w-16 h-16 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-lg font-semibold text-gray-800">{testimonial.name}</h3>
                <p className="text-sm text-gray-600 italic">"{testimonial.text}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SimpleTestimonialsSlider;

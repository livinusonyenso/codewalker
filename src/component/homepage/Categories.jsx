// components/WhyChooseUs.js
import React from 'react';

const reasons = [
  {
    name: 'Proven Roadmaps',
    description: 'Step-by-step systems designed to get you results, not just information.',
    iconUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bgColor: 'bg-blue-100',
    hoverColor: 'bg-blue-200'
  },
  {
    name: 'Real-World Experience',
    description: 'Learn from someone who has walked the path and built successful systems.',
    iconUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bgColor: 'bg-green-100',
    hoverColor: 'bg-green-200'
  },
  {
    name: 'Community Support',
    description: 'Join a network of ambitious individuals committed to growth and success.',
    iconUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bgColor: 'bg-pink-100',
    hoverColor: 'bg-pink-200'
  },
  {
    name: 'Actionable Content',
    description: 'No fluff—just practical strategies you can implement immediately.',
    iconUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bgColor: 'bg-purple-100',
    hoverColor: 'bg-purple-200'
  },
];

const WhyChooseUs = () => {
  return (
    <section className="px-6 py-12 bg-gray-100">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          Why Choose CODEwalker
        </h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          We don't just teach—we transform. Here's what sets us apart.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`${reason.bgColor} p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer hover:${reason.hoverColor} `}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white mb-4 mx-auto overflow-hidden">
                <img
                  src={reason.iconUrl}
                  alt={`${reason.name} icon`}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Reason Name */}
              <h3 className="text-xl font-semibold text-center text-gray-800 mb-2">
                {reason.name}
              </h3>
              {/* Description */}
              <p className="text-gray-600 text-center text-sm">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

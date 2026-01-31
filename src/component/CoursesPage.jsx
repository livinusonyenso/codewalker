// pages/CoursesPage.js
import React from 'react';

const GUMROAD_URL = 'https://codewalker.gumroad.com/l/jersoj?layout=profile';

const programs = [
  {
    title: 'Breaking Into Tech: 5 Ways To Land Your Dream Job',
    instructor: 'CODEwalker',
    price: '$3',
    description: 'A comprehensive e-book guide covering everything you need to land your dream tech job. Learn how to master technical interviews, optimize your resume, build a standout LinkedIn profile, conduct market research, and develop a learning mindset.',
    rating: 5.0,
    reviews: 4,
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Master Technical Interviews', 'Optimize Your Resume', 'Optimize Your LinkedIn', 'Conduct Market Research', 'Learning How To Learn'],
  },
  {
    title: 'The 90 Day Freedom System™',
    instructor: 'CODEwalker',
    price: '$2,000+',
    description: 'A complete system for business owners who want to build operations that run without constant oversight. Eliminate chaos, create scalable processes, and achieve true business freedom.',
    rating: 5.0,
    reviews: 0,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Eliminate Operational Chaos', 'Build Scalable Systems', 'Escape Bottlenecks', 'Run Without You'],
  },
  {
    title: 'Discord Community Access',
    instructor: 'CODEwalker',
    price: '$50',
    description: 'Join our exclusive Discord community where ambitious tech professionals and entrepreneurs connect, share insights, and support each other on the journey to success.',
    rating: 5.0,
    reviews: 0,
    imageUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    features: ['Networking Opportunities', 'Peer Support', 'Accountability Partners', 'Exclusive Resources'],
  },
];

const CoursesPage = () => {
  const handleCourse = () => {
    window.open(GUMROAD_URL, '_blank');
  };

  return (
    <main className="bg-gray-50 min-h-screen py-12">
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4 animate-fade-in">
          CODEwalker Programs
        </h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Choose the path that fits your goals. Whether you're breaking into tech or scaling your business, we have the resources to help you succeed.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="relative flex flex-col items-start p-6 bg-white rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
              onClick={handleCourse}
            >
              {/* Program Image */}
              <img
                src={program.imageUrl}
                alt={program.title}
                className="w-full h-52 rounded-lg mb-4 object-cover animate-fade-in"
              />

              {/* Price Tag */}
              <span className="absolute top-8 right-8 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {program.price}
              </span>

              {/* Program Details */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {program.title}
              </h3>
              <p className="text-sm text-gray-600 mb-1">
                By: <span className="font-medium">{program.instructor}</span>
              </p>
              <p className="text-gray-700 text-sm mb-4">{program.description}</p>

              {/* Features */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">What you'll get:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Star Rating */}
              <div className="flex items-center mb-4">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={`${
                      i < Math.floor(program.rating) ? 'text-yellow-400' : 'text-gray-300'
                    } text-lg`}
                  >
                    ★
                  </span>
                ))}
                <span className="ml-2 text-sm text-gray-500">({program.rating}) {program.reviews > 0 && `• ${program.reviews} reviews`}</span>
              </div>

              {/* Enroll Button */}
              <button className="w-full py-2 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-indigo-700 transition duration-300 ease-in-out mt-auto">
                Get Access Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default CoursesPage;

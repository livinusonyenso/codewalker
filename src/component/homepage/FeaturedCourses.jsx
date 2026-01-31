// components/FeaturedCourses.js
import React from 'react';

const GUMROAD_URL = 'https://codewalker.gumroad.com/l/jersoj?layout=profile';

const courses = [
  {
    title: 'Breaking Into Tech: 5 Ways To Land Your Dream Job',
    instructor: 'CODEwalker',
    price: '$3',
    description: 'A comprehensive guide to kickstart your tech career. Master technical interviews, optimize your resume & LinkedIn, and learn market research strategies.',
    rating: 5.0,
    reviews: 4,
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'The 90 Day Freedom System™',
    instructor: 'CODEwalker',
    price: '$2,000+',
    description: 'Build systems that run without you. Eliminate operational chaos, escape bottlenecks, and scale your business from beginner to advanced.',
    rating: 5.0,
    reviews: 0,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Discord Community Access',
    instructor: 'CODEwalker',
    price: '$50',
    description: 'Join an exclusive community of ambitious tech professionals and entrepreneurs. Network, learn, and grow with like-minded individuals.',
    rating: 5.0,
    reviews: 0,
    imageUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const FeaturedCourses = () => {
  const handleCourse = () => {
    window.open(GUMROAD_URL, '_blank');
  };

  return (
    <section id="courses" className="px-6 py-12 bg-gray-100">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          Our Programs
        </h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          From landing your first tech job to building a business that runs itself—we've got you covered.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="relative flex flex-col items-start p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
              onClick={handleCourse}
            >
              {/* Course Image */}
              <img
                src={course.imageUrl}
                alt={course.title}
                className="w-full h-48 rounded-md mb-4 object-cover"
              />
              {/* Price Tag */}
              <span className="absolute top-8 right-8 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {course.price}
              </span>
              {/* Course Details */}
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                {course.title}
              </h3>
              <p className="text-gray-600 mb-1">By: {course.instructor}</p>
              <p className="text-gray-700 text-sm mb-6 flex-grow">
                {course.description}
              </p>

              {/* Star Rating */}
              <div className="flex items-center mb-4">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={`${
                      i < Math.floor(course.rating) ? 'text-yellow-400' : 'text-gray-300'
                    } text-lg`}
                  >
                    ★
                  </span>
                ))}
                <span className="ml-2 text-gray-500 text-sm">({course.rating}) {course.reviews > 0 && `• ${course.reviews} reviews`}</span>
              </div>

              {/* Enroll Button */}
              <button className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition duration-300 ease-in-out mt-auto">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;

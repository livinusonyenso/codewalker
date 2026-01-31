// File: PartnerSlider.jsx

import React from 'react';

const partners = [
  { name: 'Gumroad', img: 'https://assets-global.website-files.com/6171b265e5c8aa59b42c3472/618ea7afd990103829d614ff_gumroad-logo.svg' },
  { name: 'Discord', img: 'https://assets-global.website-files.com/6257adef93867e50d84d30e2/636e0a6ca814282eca7172c6_icon_clyde_white_RGB.svg' },
  { name: 'Google', img: 'https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-1024.png' },
  { name: 'Microsoft', img: 'https://cdn.iconscout.com/icon/free/png-512/free-microsoft-logo-icon-download-in-svg-png-gif-file-formats--logos-pack-icons-722716.png?f=webp&w=512' },
  { name: 'GitHub', img: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png' },
  { name: 'LinkedIn', img: 'https://cdn-icons-png.flaticon.com/512/174/174857.png' },
];

function PartnerSlider() {
  return (
    <div className="overflow-hidden w-full bg-gray-100 py-6">
      <h2 className="text-2xl font-bold text-center text-green-600 mb-4">Platforms We Use & Trust</h2>
      <div className="flex animate-slide space-x-6">
        {partners.concat(partners).map((partner, index) => (
          <div key={index} className="flex-shrink-0 w-48 h-32 p-4 bg-white rounded-lg shadow-lg flex items-center justify-center">
            <img
              src={partner.img}
              alt={`${partner.name} logo`}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-slide {
          animation: slide 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default PartnerSlider;

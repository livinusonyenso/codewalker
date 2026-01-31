import React, { useState } from 'react';

const faqData = [
  {
    question: "What is CODEwalker?",
    answer: "CODEwalker is a platform dedicated to helping ambitious individuals break into tech careers and build businesses that run without them. We provide proven roadmaps, actionable resources, and a supportive community to accelerate your success.",
  },
  {
    question: "Who is CODEwalker for?",
    answer: "CODEwalker is for aspiring tech professionals looking to land their dream job, entrepreneurs who want to build systems that scale, and anyone seeking financial and professional freedom through technology and smart business practices.",
  },
  {
    question: "What is included in the Breaking Into Tech guide?",
    answer: "The guide covers 5 essential strategies: mastering technical interviews, optimizing your resume, enhancing your LinkedIn profile, conducting thorough market research, and learning how to learn effectively. It's designed to give you a clear path to landing your first (or next) tech role.",
  },
  {
    question: "What is The 90 Day Freedom System?",
    answer: "The 90 Day Freedom System is our comprehensive program designed for business owners who want to eliminate operational chaos, build scalable systems, and create a business that runs smoothly without constant micromanagement.",
  },
  {
    question: "What do I get with Discord Access?",
    answer: "Discord Access gives you entry to our exclusive community of tech professionals and entrepreneurs. You'll get networking opportunities, peer support, accountability partners, and direct access to share experiences and learn from others on similar journeys.",
  },
  {
    question: "How do I access the courses after purchase?",
    answer: "All purchases are handled through Gumroad. Once you complete your purchase, you'll receive immediate access to download your resources or join the community, depending on what you've purchased.",
  },
  {
    question: "Is there a refund policy?",
    answer: "Refund policies are handled through Gumroad. Please refer to the specific product page for details on refunds and guarantees.",
  },
  {
    question: "How can I contact CODEwalker?",
    answer: "You can reach us on Twitter/X at @_CODEwalker, through our Discord community, or visit our Gumroad store at codewalker.gumroad.com for more information.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-lg">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqData.map((faq, index) => (
          <div key={index} className="border-b border-gray-300">
            <button
              onClick={() => handleToggle(index)}
              className="w-full text-left text-lg font-semibold text-gray-700 flex justify-between items-center py-4"
            >
              {faq.question}
              <span>{activeIndex === index ? '-' : '+'}</span>
            </button>
            {activeIndex === index && (
              <div className="pl-4 pr-2 pb-4 transition-all duration-500 ease-in-out text-gray-600">
                <p className="mb-2">{faq.answer}</p>
                
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;

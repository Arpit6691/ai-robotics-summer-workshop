import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const faqs = [
    { q: 'Is prior coding knowledge required?', a: 'No, beginners are completely welcome. We start from the absolute basics.' },
    { q: 'Will recordings be provided?', a: 'Yes, recordings of all live sessions will be available on the student dashboard.' },
    { q: 'Will students receive certificates?', a: 'Yes, after successful completion of the workshop and final project, a verifiable certificate will be awarded.' },
    { q: 'What hardware/software is needed?', a: 'Just a laptop/desktop with a stable internet connection and a modern browser. We use web-based simulators.' }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">FAQ</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none bg-slate-50 hover:bg-slate-100 transition-colors"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="font-semibold text-lg text-slate-800">{faq.q}</span>
                <span className={`transform transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-primary' : 'text-slate-400'}`}>
                  ▼
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 py-5 bg-white text-slate-600 border-t border-slate-100">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

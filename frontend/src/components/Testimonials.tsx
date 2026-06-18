import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    { name: 'Priya Sharma', role: 'Mother of 10-year-old', text: 'My son absolutely loved the robotics projects! He now talks about building his own automated toys. Highly recommended.', rating: 5 },
    { name: 'Rahul Desai', role: 'Father of 12-year-old', text: 'The curriculum is very well structured. The mentors are patient and explain complex AI concepts in a very simple way.', rating: 5 },
    { name: 'Sneha Patel', role: 'Mother of 14-year-old', text: 'A great summer activity. My daughter learned Python basics and even built a small chatbot by the end of the 4 weeks!', rating: 4 },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Parents Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full relative"
            >
              {/* Quote icon */}
              <div className="text-slate-200 mb-4">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 32 32"><path d="M10.333 14.333c0-3.125 2.542-5.667 5.667-5.667v-4c-5.333 0-9.667 4.333-9.667 9.667v13h9.667v-13h-5.667zM25.667 14.333c0-3.125 2.542-5.667 5.667-5.667v-4c-5.333 0-9.667 4.333-9.667 9.667v13h9.667v-13h-5.667z"></path></svg>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow italic">"{review.text}"</p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

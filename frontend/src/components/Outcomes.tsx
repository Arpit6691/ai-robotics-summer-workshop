import React from 'react';
import { motion } from 'framer-motion';

const Outcomes = () => {
  const outcomes = [
    'Basics of Artificial Intelligence',
    'Robotics and Sensors',
    'Problem Solving with Technology',
    'Coding Fundamentals',
    'Building Real-World Mini Projects',
    'Creative Thinking and Innovation'
  ];

  return (
    <section id="outcomes" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">Learning Outcomes</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">What will your child learn?</h3>
            <p className="text-lg text-slate-600 mb-8">
              Our curriculum is designed to transform curious minds into innovative creators. Through practical applications, kids will grasp complex concepts effortlessly.
            </p>
            
            <div className="space-y-4">
              {outcomes.map((outcome, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-secondary to-primary flex items-center justify-center text-white font-bold mr-4">
                    ✓
                  </div>
                  <span className="text-slate-800 font-medium text-lg">{outcome}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Visual element representing learning */}
            <div className="relative aspect-square rounded-full bg-gradient-to-tr from-sky-100 to-indigo-100 p-8 flex items-center justify-center">
              <div className="absolute inset-0 border-[20px] border-white/50 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute w-3/4 h-3/4 bg-white rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-4 border-slate-50 z-10">
                 <img 
                    src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80" 
                    alt="Robot holding a learning tool" 
                    className="w-full h-full object-cover"
                 />
              </div>
              
              {/* Floating elements */}
              <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-10 left-10 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-2xl z-20">🤖</motion.div>
              <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="absolute bottom-10 right-10 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-2xl z-20">💻</motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Outcomes;

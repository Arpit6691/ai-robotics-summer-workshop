import React from 'react';
import { motion } from 'framer-motion';
import { FaDesktop, FaRobot, FaLightbulb, FaUsers, FaCertificate, FaStar } from 'react-icons/fa';

const Features = () => {
  const features = [
    { title: 'Live Interactive Classes', desc: 'Real-time learning with experienced instructors in an engaging environment.', icon: <FaDesktop className="w-8 h-8" /> },
    { title: 'Hands-on Robotics Projects', desc: 'Build working robots and understand the mechanics behind them.', icon: <FaRobot className="w-8 h-8" /> },
    { title: 'AI Fundamentals for Kids', desc: 'Demystifying artificial intelligence with kid-friendly concepts and games.', icon: <FaLightbulb className="w-8 h-8" /> },
    { title: 'Industry Mentors', desc: 'Learn directly from professionals working in tech and robotics.', icon: <FaUsers className="w-8 h-8" /> },
    { title: 'Certificate of Completion', desc: 'Earn a verifiable certificate to showcase your new skills.', icon: <FaCertificate className="w-8 h-8" /> },
    { title: 'Small Batch Size', desc: 'Personalized attention with limited students per batch.', icon: <FaStar className="w-8 h-8" /> },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Premium Learning Experience</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-500"></div>
              
              <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 text-primary rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

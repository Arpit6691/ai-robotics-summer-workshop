import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
}

const RegistrationForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<EnquiryForm>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const onSubmit: SubmitHandler<EnquiryForm> = async (data) => {
    setIsLoading(true);
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        toast.success(result.message || 'Registration submitted successfully!');
        reset();
      } else {
        toast.error(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Network error. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="register" className="py-24 relative overflow-hidden bg-slate-900">
      <ToastContainer position="bottom-right" theme="dark" />
      
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-300">
              Ready to shape <br /> your child's future?
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              Enroll now to secure a spot in our upcoming AI & Robotics Summer Workshop. Seats are filling up fast!
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-slate-300">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                Limited batch size for personal attention
              </li>
              <li className="flex items-center text-slate-300">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                Access to all project source codes
              </li>
              <li className="flex items-center text-slate-300">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                1-on-1 doubt clearing sessions
              </li>
            </ul>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Enroll Your Child</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Parent's Name</label>
                  <input 
                    type="text" 
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.name ? 'border-red-400 focus:ring-red-400' : 'border-slate-600 focus:ring-primary'} text-white focus:outline-none focus:ring-2 transition-shadow`}
                    placeholder="John Doe"
                    {...register("name", { 
                      required: "Name is required",
                      minLength: { value: 3, message: "Name must be at least 3 characters" }
                    })} 
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.email ? 'border-red-400 focus:ring-red-400' : 'border-slate-600 focus:ring-primary'} text-white focus:outline-none focus:ring-2 transition-shadow`}
                    placeholder="john@example.com"
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+\.\S+$/i, message: "Invalid email format" }
                    })} 
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-slate-600 focus:ring-primary'} text-white focus:outline-none focus:ring-2 transition-shadow`}
                    placeholder="1234567890"
                    {...register("phone", { 
                      required: "Phone number is required",
                      pattern: { value: /^\d{10}$/, message: "Phone number must be exactly 10 digits" }
                    })} 
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
                </div>
                
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full py-4 rounded-xl bg-accent hover:bg-orange-600 text-white font-bold text-lg transition-all transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(249,115,22,0.3)] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center mt-4"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : "Secure Your Spot"}
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">No payment required right now.</p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;

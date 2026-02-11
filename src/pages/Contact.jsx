import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send("service_zehhwuy", "template_rhranf9", formData, "WEJFesRXefUHiJUhj")
      .then(() => {
        setIsSubmitted(true);
        setFormData({ user_name: "", user_email: "", user_phone: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      })
      .catch(console.error);
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Visit Us",
      details: ["Saravanampatti, Coimbatore,", "Tamil Nadu, India"],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Call Us",
      details: ["+91 98765 43210", "Booking & Inquiries"],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Working Hours",
      details: ["Mon - Sun: 09:00 AM - 10:00 PM", "Including Public Holidays"],
    },
  ];

  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden" id="contact">
      {/* Background Decorative Circles */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-96 h-96 border-[40px] border-[#c9ab81] rounded-full"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute bottom-32 right-32 w-96 h-96 border-[40px] border-[#c9ab81] rounded-full"
          animate={{
            y: [0, -25, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium"
          >
            Get In Touch
          </motion.p>

          {/* Decorative divider */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            <div className="flex gap-2">
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
            </div>
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-['Forum'] text-6xl md:text-7xl text-white mb-4"
          >
            Contact Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#9e9e9e] max-w-2xl mx-auto"
          >
            Have questions or want to make a reservation? We'd love to hear from you
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          
          {/* LEFT SIDE: Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 group"
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 border-2 border-[#c9ab81]/30 rounded-full flex items-center justify-center text-[#c9ab81] group-hover:border-[#c9ab81] group-hover:bg-[#c9ab81]/10 transition-all duration-300">
                    {info.icon}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-['Forum'] text-2xl text-white mb-3 group-hover:text-[#c9ab81] transition-colors">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-[#9e9e9e] text-sm leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-[#c9ab81]/10">
              <h3 className="font-['Forum'] text-2xl text-white mb-4">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {["Facebook", "Instagram", "Twitter"].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 border border-[#c9ab81]/30 rounded-full flex items-center justify-center text-[#9e9e9e] hover:text-[#c9ab81] hover:border-[#c9ab81] transition-all duration-300"
                  >
                    <span className="sr-only">{social}</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="border-2 border-[#c9ab81]/20 p-8 md:p-12 relative overflow-hidden group hover:border-[#c9ab81]/40 transition-all duration-300">
              
              {/* Corner Decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#c9ab81]/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#c9ab81]/30" />

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-20"
                  >
                    <div className="w-20 h-20 border-2 border-[#c9ab81] rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-[#c9ab81]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-['Forum'] text-3xl text-white mb-4">Thank You!</h3>
                    <p className="text-[#9e9e9e] mb-2">Your message has been received.</p>
                    <p className="text-[#c9ab81] text-sm">We'll get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#c9ab81] mb-3">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="user_name"
                        required
                        value={formData.user_name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-[#c9ab81]/20 py-3 text-white focus:border-[#c9ab81] transition-colors outline-none placeholder:text-[#9e9e9e]/50"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#c9ab81] mb-3">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="user_email"
                        required
                        value={formData.user_email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-[#c9ab81]/20 py-3 text-white focus:border-[#c9ab81] transition-colors outline-none placeholder:text-[#9e9e9e]/50"
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#c9ab81] mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="user_phone"
                        value={formData.user_phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-[#c9ab81]/20 py-3 text-white focus:border-[#c9ab81] transition-colors outline-none placeholder:text-[#9e9e9e]/50"
                        placeholder="Enter your phone (optional)"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#c9ab81] mb-3">
                        Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-[#c9ab81]/20 py-3 text-white focus:border-[#c9ab81] transition-colors outline-none resize-none placeholder:text-[#9e9e9e]/50"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 border-2 border-[#c9ab81] bg-transparent text-[#c9ab81] text-sm font-bold tracking-[0.2em] uppercase hover:bg-[#c9ab81] hover:text-black transition-all duration-300 mt-8"
                    >
                      SEND MESSAGE
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
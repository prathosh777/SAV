import React from "react";
import { motion } from "framer-motion";

const EventsSection = () => {
  const events = [
    {
      image:
        "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80",
      date: "15/09/2022",
      category: "Food, Flavour",
      title: "Flavour so good you'll try to eat with your eyes.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      date: "08/09/2022",
      category: "Healthy Food",
      title: "Flavour so good you'll try to eat with your eyes.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
      date: "03/09/2022",
      category: "Recipe",
      title: "Flavour so good you'll try to eat with your eyes.",
    },
  ];

  return (
    <section className="py-24 bg-[#0f0f0f]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase mb-4"
          >
            Recent Updates
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl    text-white"
          >
            Upcoming Event
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-6">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-[#c9ab81] text-[#0c0c0c] px-4 py-2   text-sm">
                  {event.date}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="text-[#c9ab81]   text-sm mb-3 text-center">
                {event.category}
              </p>
              <h3 className="text-xl    text-white text-center group-hover:text-[#c9ab81] transition-colors">
                {event.title}
              </h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-block px-12 py-5 bg-[#c9ab81] text-[#0c0c0c]   text-sm font-bold tracking-wider hover:bg-[#b89968] transition-colors"
          >
            View Our Blog
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;

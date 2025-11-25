import React from 'react';
import { motion } from 'framer-motion';

export default function Clients({ data }) {
    if (!data) return null;

    return (
        <section id="clients" className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-2xl font-bold text-gray-500 uppercase tracking-widest">{data.title}</h2>
            </div>

            <div className="relative w-full">
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex space-x-16 items-center whitespace-nowrap"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 20
                        }}
                    >
                        {/* Duplicate list for infinite scroll effect */}
                        {[...data.items, ...data.items].map((client, index) => (
                            <div key={index} className="w-48 h-24 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                <img
                                    src={client.logo}
                                    alt={client.name}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Gradient Overlays */}
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent pointer-events-none" />
            </div>
        </section>
    );
}

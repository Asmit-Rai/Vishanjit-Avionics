import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Services({ data }) {
    if (!data) return null;

    return (
        <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Dot Pattern Background */}
            <div
                className="absolute bottom-0 left-0 w-full h-64 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#0056b3 1.5px, transparent 1.5px)',
                    backgroundSize: '24px 24px'
                }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-primary max-w-2xl leading-tight"
                    >
                        {data.title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-600 max-w-xl leading-relaxed"
                    >
                        {data.subtitle}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {data.items.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative h-96 overflow-hidden cursor-pointer bg-gray-900"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:translate-x-2"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-300" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                                    <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">
                                        {service.title}
                                    </h3>

                                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                                        <p className="text-gray-200 text-sm leading-relaxed mb-4 border-l-2 border-primary pl-3">
                                            {service.desc}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                                        <span className="text-sm font-medium uppercase tracking-wider">Learn More</span>
                                        <ArrowRight className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-2" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

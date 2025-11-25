import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';

export default function About({ data }) {
    if (!data) return null;

    return (
        <section id="about" className="py-24 bg-white text-gray-900 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16 items-stretch"> 

                    {/* Left Column */}
                    <div className="w-full lg:w-1/2 flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-6"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Our Story</span>
                                <div className="h-[1px] w-8 bg-primary"></div>
                                <ArrowRight className="w-4 h-4 text-primary rotate-45" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="rounded-3xl overflow-hidden relative flex-1 h-full min-h-[400px] shadow-xl"
                        >
                            <img
                                src={data.image}
                                alt="Team meeting"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-12">
                        {/* Secondary Images */}
                        <div className="flex gap-6">
                            {data.secondaryImages?.map((img, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + (index * 0.1) }}
                                    className="relative w-1/2 h-48 rounded-2xl overflow-hidden group shadow-lg"
                                >
                                    <img
                                        src={img.url}
                                        alt={img.tag}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                                        <span className="text-xs font-bold text-primary">{img.tag}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Text Content - Updated with Paragraphs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="space-y-6" // Adds spacing between the paragraphs
                        >
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Vishanjit Avionics Private Limited is a forward-thinking aerospace and avionics company specializing in the development of high-performance electronic systems for space and advanced applications. We design and deliver reliable, mission-critical solutions for CubeSats and small satellites, supporting the growing demands of the new-age space economy.
                            </p>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Our expertise spans across satellite and drone subsystems, including Electrical Power Systems (EPS), onboard computers, communication modules, and FPGA-based embedded systems. With a strong focus on innovation, precision engineering, and quality, we provide scalable solutions that meet the stringent requirements of space missions and high-reliability environments.
                            </p>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                At Vishanjit Avionics, we combine technical excellence with practical engineering to transform complex concepts into robust, flight-ready systems. Our mission is to empower space innovators, research institutions, and emerging satellite ventures with dependable, cost-effective, and customized avionics solutions that accelerate their journey from idea to orbit.
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 pt-8 mt-auto">
                            {data.stats?.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + (index * 0.1) }}
                                >
                                    <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wide">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
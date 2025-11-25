import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';

export default function About({ data }) {
    if (!data) return null;

    return (
        <section id="about" className="py-24 bg-white text-gray-900 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Left Column */}
                    <div className="w-full lg:w-1/2 flex flex-col">
                        {/* Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-8"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Our Story</span>
                                <div className="h-[1px] w-8 bg-primary"></div>
                                <ArrowRight className="w-4 h-4 text-primary rotate-45" />
                            </div>

                            <div className="relative pl-6 border-l-4 border-primary">
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                                    Your Vision Our Expertise Your Success <span className="text-gray-400">Get Noticed</span> <span className="text-primary">Generate Leads</span> <span className="text-gray-900">Dominate.</span>
                                </h2>
                            </div>
                        </motion.div>

                        {/* Large Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="mt-auto rounded-3xl overflow-hidden relative h-[500px] shadow-xl"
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

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                        >
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {data.text}
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 pt-8">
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

                        {/* CTA / Avatars */}
                        {/* <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                            className="flex items-center gap-6 mt-auto"
                        >
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-gray-100 shadow-sm">
                                        <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>

                            <button className="flex items-center gap-4 group text-gray-900 hover:text-primary transition-colors">
                                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300 shadow-sm">
                                    <Play className="w-4 h-4 fill-current" />
                                </div>
                                <span className="text-sm font-bold tracking-wider uppercase">Watch Intro</span>
                            </button>
                        </motion.div> */}
                    </div>
                </div>
            </div>
        </section>
    );
}

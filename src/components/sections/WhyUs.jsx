import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Globe, Headphones, Shield, ArrowRight } from 'lucide-react';

export default function WhyUs({ data }) {
    if (!data) return null;

    const icons = [Clock, Globe, Headphones, Shield];

    return (
        <section id="why-us" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full border border-gray-200 bg-gray-50 text-xs font-semibold tracking-wider text-gray-600 uppercase mb-6"
                    >
                        Why Choose Us
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 max-w-2xl leading-tight"
                    >
                        Why <span className="text-primary">Vishanjit Avionics</span> is The Right Choice for You
                    </motion.h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1: Uptime (Small) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-gray-50 p-8 rounded-3xl hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between h-80"
                    >
                        <div className="w-24 h-24 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-900 mb-6">
                            {/* <Clock className="w-6 h-6" /> */}
                            <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="w-24 h-24 rounded-full" alt="" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{data.items[0].title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {data.items[0].description}
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 2: Coverage (Small) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-gray-50 p-8 rounded-3xl hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between h-80"
                    >
                        <div className="w-24 h-24 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-900 mb-6">
                            {/* <Globe className="w-6 h-6" /> */}
                            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="w-24 h-24 rounded-full" alt="" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{data.items[1].title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {data.items[1].description}
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 3: Support (Tall, Highlighted) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="md:col-start-3 md:row-span-2 bg-primary p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between min-h-[400px] md:h-auto text-white relative overflow-hidden group"
                    >
                        <div className="relative z-10">
                            <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white mb-8">
                                {/* <Headphones className="w-6 h-6" /> */}
                                <img src='https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' className='h-24 w-24 rounded-full' alt="" />
                            </div>
                            <h3 className="text-3xl font-bold mb-4">{data.items[2].title}</h3>
                            <p className="text-white/80 leading-relaxed mb-8">
                                {data.items[2].description}
                            </p>
                            <p className="text-white/80 text-sm mb-8">
                                Whether you're a government agency or a private enterprise, our support team is ready to assist you.
                            </p>
                        </div>

                        <button className="relative z-10 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 group-hover:gap-3">
                            Contact Support <ArrowRight className="w-5 h-5" />
                        </button>

                        {/* Decorative Gradient */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
                    </motion.div>

                    {/* Card 4: Security (Wide) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="md:col-span-2 bg-gray-50 p-8 rounded-3xl hover:shadow-lg transition-shadow duration-300 flex flex-col md:flex-row items-start md:items-center gap-8"
                    >
                        <div className="w-24 h-24 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-900 shrink-0">
                            {/* <Shield className="w-8 h-8" /> */}
                            <img src="https://images.unsplash.com/photo-1638262052640-82e94d64664a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="w-24 h-24 rounded-full" alt="" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{data.items[3].title}</h3>
                            <p className="text-gray-600 leading-relaxed max-w-lg">
                                {data.items[3].description} We adhere to the strictest international security standards to ensure your data remains protected at all times.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

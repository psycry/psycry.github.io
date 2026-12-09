import * as React from 'react';
import CTAButton from '../components/CTAButton';

const HomePage: React.FC = () => (
    <div className="animate-fade-in">
        {/* Hero Section */}
        <section className="relative pt-16 md:pt-24 pb-20 text-white overflow-hidden">
            <div className="absolute inset-0 bg-slate-900"></div>
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')]"></div>
            <div className="container mx-auto px-6 relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-teal-400">
                    Empowering Your Business.
                </h1>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-200 mb-6">Everywhere.</h2>
                <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
                    We design and build bespoke software solutions that streamline operations, boost efficiency, and drive business growth. From custom applications to strategic consulting, we are your engineering partner.
                </p>
                <CTAButton href="#services">Explore Our Solutions</CTAButton>
            </div>
        </section>

        {/* Services Overview Section */}
        <section className="py-20 bg-slate-800/50">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-slate-100 mb-12">Bespoke Software & Strategic Consulting</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <div className="bg-slate-900 p-8 rounded-lg border border-slate-700 hover:border-purple-500 transition-all transform hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-white mb-4">Products</h3>
                        <p className="text-slate-400 mb-6">From automated platforms to custom applications, we design and build robust technology tailored to your business needs.</p>
                        <a href="#products" className="font-semibold text-teal-400 hover:text-teal-300">Explore Tech Solutions &rarr;</a>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-lg border border-slate-700 hover:border-teal-500 transition-all transform hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-white mb-4">Services</h3>
                        <p className="text-slate-400 mb-6">Expert guidance on software architecture, technology selection, and process automation to scale your operations.</p>
                        <a href="#services" className="font-semibold text-purple-400 hover:text-purple-300">View Consulting Paths &rarr;</a>
                    </div>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-slate-900">
            <div className="container mx-auto px-6 py-20 text-center">
                <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Innovate?</h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">Let's partner to accelerate your business goals with high-performance custom technology.</p>
                <CTAButton>Connect with Us</CTAButton>
            </div>
        </section>
    </div>
);

export default HomePage;
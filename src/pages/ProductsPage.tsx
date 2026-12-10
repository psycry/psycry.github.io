import * as React from 'react';
import CTAButton from '../components/CTAButton';

const ProductsPage: React.FC = () => (
    <div className="animate-fade-in">
        {/* Hero Section */}
        {/*<section className="relative pt-16 md:pt-24 pb-20 text-white overflow-hidden">*/}
        {/*    <div className="absolute inset-0 bg-slate-900"></div>*/}
        {/*    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')]"></div>*/}
        {/*    <div className="container mx-auto px-6 relative z-10 text-center">*/}
        {/*        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-teal-400">*/}
        {/*            Empowering the Future.*/}
        {/*        </h1>*/}
        {/*        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-200 mb-6">Anywhere.</h2>*/}
        {/*        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">*/}
        {/*            We build the digital tools and strategies that empower you to work from anywhere on Earth. Your journey to location independence starts here.*/}
        {/*        </p>*/}
        {/*        <CTAButton href="#services">Begin Your Journey</CTAButton>*/}
        {/*    </div>*/}
        {/*</section>*/}

        {/* Services Overview Section */}
        <section className="py-20 bg-slate-800/50">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-slate-100 mb-4">Digital Nomad LLC — Active Systems &amp; Products</h2>
                <p className="text-slate-400 mb-12 max-w-3xl mx-auto">
                    Digital Nomad LLC operates software systems, live-market trading infrastructure, living systems specifications, and autonomous agent workflows.
                </p>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
                    <div className="bg-slate-900 p-8 rounded-lg border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-3">Phronarch</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Multi-venue quantitative stock and crypto trading infrastructure and automated execution platform.
                        </p>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-lg border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-3">Shelter Source</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Crowdsourced community resource discovery platform.
                        </p>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-lg border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-3">Living Systems (LSM &amp; LSA)</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Specification and engineering framework focused on autopoietic software, intrinsic self-verifying code, zero-indexed term notes, binding invariants, and cross-model audits.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        {/*<section className="bg-slate-900">*/}
        {/*    <div className="container mx-auto px-6 py-20 text-center">*/}
        {/*        <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Start?</h2>*/}
        {/*        <p className="text-slate-400 mb-8 max-w-xl mx-auto">The world is waiting. Let's build your digital toolkit for a life without borders.</p>*/}
        {/*        <CTAButton>Connect with Us</CTAButton>*/}
        {/*    </div>*/}
        {/*</section>*/}
    </div>
);

export default ProductsPage;
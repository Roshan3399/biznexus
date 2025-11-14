import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

const ParticleBackground = () => {
    const particleContainerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      const container = particleContainerRef.current;
      if (!container) return;
  
      // Clear existing particles to avoid duplication on re-renders in dev mode
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
  
      const particleCount = 25;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 15 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = `${duration}s`;
        
        const delay = Math.random() * 5;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
      }
    }, []);
  
    return <div ref={particleContainerRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};


const HomePage = () => {
    useEffect(() => {
        const handleScroll = () => {
            const features = document.querySelectorAll('.feature-card');
            const windowHeight = window.innerHeight;
            
            features.forEach(feature => {
                const featurePosition = feature.getBoundingClientRect().top;
                if (featurePosition < windowHeight - 100) {
                    (feature as HTMLElement).style.opacity = '1';
                    (feature as HTMLElement).style.transform = 'translateY(0)';
                }
            });
        };

        document.querySelectorAll('.feature-card').forEach(card => {
            (card as HTMLElement).style.opacity = '0';
            (card as HTMLElement).style.transform = 'translateY(20px)';
            (card as HTMLElement).style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="w-full overflow-hidden">
            <ParticleBackground />

            {/* Hero Section */}
            <section className="hero-gradient pt-28 pb-20 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center">
                        <div className="lg:w-1/2 mb-12 lg:mb-0">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Revolutionize Your <span className="text-gradient">Business Operations</span>
                            </h1>
                            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                                Biznexus connects enterprises with cutting-edge AI solutions, real-time analytics, and seamless collaboration tools to drive growth and innovation.
                            </p>
                            <div className="flex">
                                <NavLink to="/signup" className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg text-center">
                                    Start Your Journey
                                </NavLink>
                            </div>
                            <div className="mt-12 flex items-center">
                                <div className="flex -space-x-3">
                                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-gray-800"/>
                                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-gray-800"/>
                                    <img src="https://randomuser.me/api/portraits/men/67.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-gray-800"/>
                                </div>
                                <div className="ml-4">
                                    <p className="font-semibold">Join 12,500+ businesses</p>
                                    <p className="text-gray-400 text-sm">Trusted by industry leaders</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="lg:w-1/2 flex justify-center items-center">
                            <div className="relative w-80 h-80 md:w-[400px] md:h-[400px] flex items-center justify-center">
                                <div className="w-60 h-60 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center animate-float">
                                    <i className="fas fa-cubes text-white text-7xl opacity-80"></i>
                                </div>
                                <div className="absolute -top-8 -left-8 w-20 h-20 rounded-full bg-blue-500 opacity-30 glow animate-float" style={{animationDelay: '1s'}}></div>
                                <div className="absolute -bottom-8 -right-8 w-16 h-16 rounded-full bg-cyan-500 opacity-30 glow animate-float" style={{animationDelay: '2s'}}></div>
                                <div className="absolute top-1/2 -right-12 w-12 h-12 rounded-full bg-purple-500 opacity-30 glow animate-float" style={{animationDelay: '3s'}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center section-divider mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful <span className="text-gradient">Features</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to transform your business operations</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <NavLink to="/features" className="feature-card card-gradient p-6 rounded-2xl border block">
                            <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6"><i className="fas fa-brain text-blue-400 text-2xl"></i></div>
                            <h3 className="text-xl font-bold mb-3">AI-Powered Insights</h3>
                            <p className="text-gray-400">Leverage advanced machine learning to uncover hidden opportunities and predict market trends.</p>
                        </NavLink>
                        <NavLink to="/features" className="feature-card card-gradient p-6 rounded-2xl border block">
                            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6"><i className="fas fa-chart-line text-cyan-400 text-2xl"></i></div>
                            <h3 className="text-xl font-bold mb-3">Real-time Analytics</h3>
                            <p className="text-gray-400">Monitor key metrics with interactive dashboards that update instantly as data flows in.</p>
                        </NavLink>
                        <NavLink to="/features" className="feature-card card-gradient p-6 rounded-2xl border block">
                            <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6"><i className="fas fa-users text-purple-400 text-2xl"></i></div>
                            <h3 className="text-xl font-bold mb-3">Team Collaboration</h3>
                            <p className="text-gray-400">Connect teams across departments with seamless communication and project management tools.</p>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-6 lg:px-12 bg-dark-800">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center section-divider mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">How <span className="text-gradient">Biznexus Works</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">A seamless journey to business transformation</p>
                    </div>
                    
                    <div className="relative">
                        <div className="hidden md:block absolute top-1/2 left-1/4 right-3/4 h-1 bg-blue-500/30"></div>
                        <div className="hidden md:block absolute top-1/2 left-3/4 right-1/4 h-1 bg-blue-500/30"></div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-6 relative"><span className="text-2xl font-bold text-blue-400">1</span><div className="absolute w-32 h-32 rounded-full border-2 border-blue-500/20 orbit"></div></div>
                                <h3 className="text-xl font-bold mb-3">Connect & Integrate</h3>
                                <p className="text-gray-400">Link your existing tools and data sources in minutes with our plug-and-play system.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-20 h-20 rounded-full bg-cyan-500/10 flex items-center justify-center mx-auto mb-6 relative"><span className="text-2xl font-bold text-cyan-400">2</span><div className="absolute w-32 h-32 rounded-full border-2 border-cyan-500/20 orbit" style={{animationDelay: '-5s'}}></div></div>
                                <h3 className="text-xl font-bold mb-3">Analyze & Optimize</h3>
                                <p className="text-gray-400">Our AI engine processes your data to identify inefficiencies and growth opportunities.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-6 relative"><span className="text-2xl font-bold text-purple-400">3</span><div className="absolute w-32 h-32 rounded-full border-2 border-purple-500/20 orbit" style={{animationDelay: '-10s'}}></div></div>
                                <h3 className="text-xl font-bold mb-3">Execute & Grow</h3>
                                <p className="text-gray-400">Implement recommendations and track results with real-time performance metrics.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 lg:px-12">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="card-gradient rounded-3xl p-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join thousands of forward-thinking companies already achieving remarkable results with Biznexus.</p>
                        <div className="flex justify-center">
                            <NavLink to="/signup" className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg">Start Your Journey</NavLink>
                        </div>
                        <p className="mt-6 text-gray-400 text-sm">No credit card required • 14-day free trial • Cancel anytime</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
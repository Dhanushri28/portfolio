import React from 'react';
import { Button } from './ui/button';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Hero = () => {
  const { personal } = portfolioData;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-gray-900 via-indigo-950 to-gray-900">
      {/* Full Immersive Galaxy Background */}
      <div className="stars"></div>
      <div className="galaxy-overlay"></div>
      
      <div className="absolute inset-0">
        {/* Large Galaxy Centers */}
        <div className="absolute top-1/4 left-1/6 w-40 h-40 bg-gradient-conic from-blue-400/20 via-purple-400/30 to-cyan-400/20 rounded-full animate-galaxy blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/5 w-32 h-32 bg-gradient-conic from-violet-400/25 via-pink-400/20 to-indigo-400/25 rounded-full animate-galaxy blur-lg" style={{ animationDelay: '-20s' }}></div>
        
        {/* Nebula Clouds */}
        <div className="absolute top-10 right-20 w-60 h-60 bg-gradient-radial from-blue-400/15 via-purple-400/10 to-transparent rounded-full animate-nebula blur-2xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-cyan-400/10 via-indigo-400/15 to-transparent rounded-full animate-nebula blur-3xl" style={{ animationDelay: '-10s' }}></div>
        
        {/* Enhanced Star Constellation */}
        <div className="absolute top-16 left-12 w-1.5 h-1.5 bg-blue-200 rounded-full animate-twinkle shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
        <div className="absolute top-32 right-24 w-2 h-2 bg-purple-200 rounded-full animate-twinkle delay-300 shadow-[0_0_15px_rgba(139,92,246,0.8)]"></div>
        <div className="absolute top-80 left-1/4 w-1 h-1 bg-white rounded-full animate-twinkle delay-500 shadow-[0_0_8px_rgba(255,255,255,0.9)]"></div>
        <div className="absolute bottom-40 right-1/4 w-1.5 h-1.5 bg-cyan-200 rounded-full animate-twinkle delay-700 shadow-[0_0_12px_rgba(6,182,212,0.8)]"></div>
        <div className="absolute bottom-60 left-16 w-1 h-1 bg-violet-200 rounded-full animate-twinkle delay-1000 shadow-[0_0_10px_rgba(139,92,246,0.7)]"></div>
        <div className="absolute top-24 right-1/3 w-0.5 h-0.5 bg-sky-300 rounded-full animate-twinkle delay-200"></div>
        <div className="absolute top-72 left-1/3 w-2 h-2 bg-indigo-300 rounded-full animate-twinkle delay-800 shadow-[0_0_14px_rgba(99,102,241,0.8)]"></div>
        <div className="absolute bottom-24 left-1/2 w-1 h-1 bg-pink-200 rounded-full animate-twinkle delay-600 shadow-[0_0_10px_rgba(236,72,153,0.7)]"></div>
        <div className="absolute top-40 right-12 w-1.5 h-1.5 bg-emerald-200 rounded-full animate-twinkle delay-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]"></div>
        <div className="absolute bottom-16 right-1/3 w-2 h-2 bg-blue-300 rounded-full animate-twinkle delay-900 shadow-[0_0_16px_rgba(59,130,246,0.9)]"></div>
        
        {/* Stardust Particles */}
        <div className="absolute top-1/4 left-1/6 w-3 h-3 bg-gradient-to-r from-blue-400/40 to-purple-400/40 rounded-full animate-stardust blur-sm"></div>
        <div className="absolute bottom-1/3 right-1/6 w-4 h-4 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 rounded-full animate-stardust delay-3000 blur-sm"></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gradient-to-r from-purple-400/50 to-indigo-400/50 rounded-full animate-stardust delay-1500 blur-sm"></div>
        <div className="absolute top-1/2 left-1/8 w-2.5 h-2.5 bg-gradient-to-r from-pink-400/35 to-violet-400/35 rounded-full animate-stardust delay-4500"></div>
        
        {/* Cosmic Wave Effects */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-400/5 to-transparent animate-cosmic-wave"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-purple-400/5 to-transparent animate-cosmic-wave delay-7500"></div>
        
        {/* Orbiting Planets */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-planet shadow-[0_0_15px_rgba(251,146,60,0.8)]"></div>
        </div>
        <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-teal-400 rounded-full animate-planet shadow-[0_0_10px_rgba(34,197,94,0.7)]" style={{ animationDelay: '-10s', animationDuration: '20s' }}></div>
        </div>
        
        {/* Aurora Effects */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-400/10 via-purple-400/5 to-transparent animate-aurora"></div>
        <div className="absolute bottom-0 right-0 w-full h-32 bg-gradient-to-t from-indigo-400/10 via-cyan-400/5 to-transparent animate-aurora" style={{ animationDelay: '-4s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-400 to-purple-400 p-1 bg-gradient-to-r from-blue-400 to-purple-400">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-full rounded-full object-cover bg-gray-800"
                />
              </div>
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-lg -z-10"></div>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-300 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </h1>
          
          <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-4 font-light">
            {personal.title}
          </h2>
          
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            {personal.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <Mail className="w-4 h-4 mr-2" />
              Get In Touch
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => scrollToSection('projects')}
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-8 py-3 rounded-lg transition-all duration-300"
            >
              <Download className="w-4 h-4 mr-2" />
              View Projects
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <ChevronDown className="w-8 h-8 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
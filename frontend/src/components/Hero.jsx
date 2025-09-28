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
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Balanced Cosmic Background */}
      <div className="absolute inset-0">
        {/* More balanced stars constellation */}
        <div className="absolute top-20 left-10 w-1 h-1 bg-blue-200 rounded-full animate-twinkle"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-purple-200 rounded-full animate-twinkle delay-300"></div>
        <div className="absolute top-60 left-1/4 w-0.5 h-0.5 bg-white rounded-full animate-twinkle delay-500"></div>
        <div className="absolute bottom-40 right-1/4 w-1 h-1 bg-blue-100 rounded-full animate-twinkle delay-700"></div>
        <div className="absolute bottom-60 left-16 w-0.5 h-0.5 bg-purple-100 rounded-full animate-twinkle delay-1000"></div>
        <div className="absolute top-32 right-1/3 w-0.5 h-0.5 bg-cyan-200 rounded-full animate-twinkle delay-200"></div>
        <div className="absolute top-80 left-1/3 w-1 h-1 bg-indigo-200 rounded-full animate-twinkle delay-800"></div>
        <div className="absolute bottom-32 left-1/2 w-0.5 h-0.5 bg-violet-200 rounded-full animate-twinkle delay-600"></div>
        <div className="absolute top-48 right-16 w-0.5 h-0.5 bg-sky-200 rounded-full animate-twinkle delay-400"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-blue-300 rounded-full animate-twinkle delay-900"></div>
        
        {/* Floating cosmic particles */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/6 w-3 h-3 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full animate-float delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-gradient-to-r from-purple-400/40 to-indigo-400/40 rounded-full animate-float delay-500"></div>
        
        {/* Enhanced cosmic gradients */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/15 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-purple-900/15 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-cyan-400/5 to-transparent rounded-full"></div>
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
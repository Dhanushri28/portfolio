import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Database, Globe, Server } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: skills.languages,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Web Development',
      icon: Globe,
      skills: skills.webDevelopment,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'DB & Query Languages',
      icon: Server,
      skills: skills.databases,
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'Technical Skills',
      icon: Database,
      skills: skills.technical,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800/50 relative overflow-hidden">
      {/* Galaxy Skills Backdrop */}
      <div className="absolute inset-0">
        {/* Skill Constellation */}
        <div className="absolute top-16 right-16 w-1.5 h-1.5 bg-sky-300 rounded-full animate-twinkle delay-150 shadow-[0_0_12px_rgba(14,165,233,0.8)]"></div>
        <div className="absolute bottom-20 left-28 w-2 h-2 bg-purple-300 rounded-full animate-twinkle delay-750 shadow-[0_0_14px_rgba(139,92,246,0.8)]"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-cyan-300 rounded-full animate-twinkle delay-450 shadow-[0_0_10px_rgba(6,182,212,0.7)]"></div>
        <div className="absolute bottom-40 left-1/5 w-1.5 h-1.5 bg-indigo-300 rounded-full animate-twinkle delay-950 shadow-[0_0_12px_rgba(99,102,241,0.8)]"></div>
        
        {/* Orbiting Skills Particles */}
        <div className="absolute top-1/4 left-1/6 w-3 h-3 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 rounded-full animate-stardust delay-2000 blur-sm"></div>
        <div className="absolute bottom-1/4 right-1/7 w-2.5 h-2.5 bg-gradient-to-r from-indigo-400/25 to-violet-400/25 rounded-full animate-stardust delay-1200 blur-sm"></div>
        <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-gradient-to-r from-purple-400/35 to-pink-400/35 rounded-full animate-stardust delay-3500"></div>
        
        {/* Skills Galaxy Core */}
        <div className="absolute top-1/3 right-1/5 w-28 h-28 bg-gradient-conic from-cyan-400/15 via-blue-400/20 to-purple-400/15 rounded-full animate-galaxy blur-lg"></div>
        
        {/* Technical Nebula */}
        <div className="absolute bottom-10 left-10 w-45 h-45 bg-gradient-radial from-indigo-400/10 via-purple-400/8 to-transparent rounded-full animate-nebula blur-2xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My technical expertise and the tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="bg-gray-900/50 border-gray-700 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 transform hover:scale-105 group"
            >
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <span>{category.title}</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary" 
                      className="bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
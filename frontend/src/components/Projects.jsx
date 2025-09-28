import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Github, ExternalLink, Calendar } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Full Galaxy Immersion */}
      <div className="absolute inset-0">
        {/* Central Galaxy */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-conic from-blue-400/20 via-purple-400/25 to-indigo-400/20 rounded-full animate-galaxy blur-xl"></div>
        
        {/* Star Clusters */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-200 rounded-full animate-twinkle delay-200 shadow-[0_0_15px_rgba(6,182,212,0.9)]"></div>
        <div className="absolute top-40 right-40 w-1.5 h-1.5 bg-violet-200 rounded-full animate-twinkle delay-800 shadow-[0_0_12px_rgba(139,92,246,0.8)]"></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-blue-200 rounded-full animate-twinkle delay-600 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
        <div className="absolute bottom-48 right-24 w-2 h-2 bg-indigo-200 rounded-full animate-twinkle delay-300 shadow-[0_0_14px_rgba(99,102,241,0.8)]"></div>
        <div className="absolute top-60 left-1/6 w-1.5 h-1.5 bg-emerald-200 rounded-full animate-twinkle delay-1100 shadow-[0_0_12px_rgba(16,185,129,0.7)]"></div>
        
        {/* Floating Cosmic Debris */}
        <div className="absolute top-1/4 left-1/5 w-4 h-4 bg-gradient-to-r from-blue-400/25 to-cyan-400/25 rounded-full animate-stardust delay-2500 blur-sm"></div>
        <div className="absolute bottom-1/3 right-1/6 w-3 h-3 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full animate-stardust delay-3000 blur-sm"></div>
        <div className="absolute top-3/4 left-3/4 w-2 h-2 bg-gradient-to-r from-indigo-400/35 to-violet-400/35 rounded-full animate-stardust delay-4000"></div>
        
        {/* Nebula Formations */}
        <div className="absolute top-10 right-10 w-50 h-50 bg-gradient-radial from-blue-400/12 via-purple-400/8 to-transparent rounded-full animate-nebula blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-60 h-60 bg-gradient-radial from-cyan-400/10 via-indigo-400/12 to-transparent rounded-full animate-nebula blur-2xl" style={{ animationDelay: '-12s' }}></div>
        
        {/* Cosmic Waves */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/3 to-transparent animate-cosmic-wave"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              My Projects
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my technical projects and innovations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card 
              key={project.id} 
              className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-lg">{project.title}</CardTitle>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{project.year}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-blue-900/50 text-blue-300 text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge 
                      variant="secondary" 
                      className="bg-gray-700 text-gray-300 text-xs"
                    >
                      +{project.technologies.length - 4} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex space-x-3 pt-2">
                  <Button
                    size="sm"
                    onClick={() => window.open(project.github, '_blank')}
                    className="bg-gray-700 hover:bg-gray-600 text-white flex-1 transition-colors duration-200"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  
                  {project.liveDemo && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(project.liveDemo, '_blank')}
                      className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white flex-1 transition-colors duration-200"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
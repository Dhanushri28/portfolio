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
    <section id="skills" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Additional Skills Overview */}
        <div className="mt-16 text-center">
          <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Key Strengths</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-medium mb-2">Full Stack Development</h4>
                  <p className="text-gray-400 text-sm">End-to-end application development with modern frameworks</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-medium mb-2">AI & Machine Learning</h4>
                  <p className="text-gray-400 text-sm">Building intelligent systems and data-driven solutions</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-white font-medium mb-2">API Development</h4>
                  <p className="text-gray-400 text-sm">RESTful services and efficient backend architectures</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/mock';

const About = () => {
  const { personal, education, certifications } = portfolioData;

  return (
    <section id="about" className="py-20 bg-gray-800/50 relative overflow-hidden">
      {/* Cosmic background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-1 h-1 bg-cyan-300 rounded-full animate-twinkle delay-100"></div>
        <div className="absolute bottom-20 left-20 w-0.5 h-0.5 bg-purple-300 rounded-full animate-twinkle delay-700"></div>
        <div className="absolute top-1/2 right-1/4 w-0.5 h-0.5 bg-blue-300 rounded-full animate-twinkle delay-400"></div>
        <div className="absolute top-16 left-1/3 w-2 h-2 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full animate-float delay-1500"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Passionate about creating innovative solutions through technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">My Journey</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {personal.bio}
                </p>
                <div className="flex items-center text-gray-400 space-x-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{personal.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Certifications</h3>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div>
                        <h4 className="text-white font-medium">{cert.title}</h4>
                        <p className="text-gray-400 text-sm">{cert.provider}</p>
                      </div>
                      <Badge variant="secondary" className="bg-blue-900/50 text-blue-300">
                        {cert.year}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education Section */}
          <div>
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Education</h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={edu.id} className="relative">
                      {index !== education.length - 1 && (
                        <div className="absolute left-4 top-10 w-0.5 h-16 bg-gradient-to-b from-blue-400 to-purple-400"></div>
                      )}
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                            <GraduationCap className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-semibold">{edu.degree}</h4>
                          <p className="text-blue-300 text-sm">{edu.institution}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <div className="flex items-center text-gray-400 text-sm">
                              <Calendar className="w-3 h-3 mr-1" />
                              <span>{edu.duration}</span>
                            </div>
                            <div className="flex items-center text-gray-400 text-sm">
                              <MapPin className="w-3 h-3 mr-1" />
                              <span>{edu.location}</span>
                            </div>
                          </div>
                          <Badge variant="outline" className="mt-2 text-green-400 border-green-400">
                            {edu.grade}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
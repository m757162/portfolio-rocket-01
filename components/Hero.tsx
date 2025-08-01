import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ArrowDown, Code, Github, Linkedin, Mail, Play, Star, Zap } from 'lucide-react';

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  const roles = [
    'Full-Stack Developer',
    'UI/UX Designer',
    'Problem Solver',
    'Tech Enthusiast',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 8,
    }));
    setParticles(newParticles);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: Code, label: 'Projects', value: '50+' },
    { icon: Star, label: 'Experience', value: '5+ Years' },
    { icon: Zap, label: 'Technologies', value: '25+' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10"></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full particle opacity-70"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}

        {/* Geometric Shapes */}
        <div className="absolute top-20 left-20 w-64 h-64 border border-cyan-400/20 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-purple-400/20 rotate-12 floating-animation"></div>
        <div className="absolute top-1/2 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-pink-400/10 to-yellow-400/10 rounded-full blur-xl floating-animation"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          
          {/* Greeting */}
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full glass-effect neon-border text-cyan-400 text-sm font-medium mb-4">
              👋 Welcome to my digital universe
            </span>
          </div>

          {/* Main Heading */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
              <span className="block neon-gradient-text">Hello, I'm</span>
              <span className="block text-white text-glow">Alex Johnson</span>
            </h1>
            
            {/* Animated Role */}
            <div className="h-12 md:h-16 relative overflow-hidden">
              <div
                className="absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-in-out"
                style={{
                  transform: `translateY(-${currentRole * 100}%)`,
                }}
              >
                {roles.map((role, index) => (
                  <h2
                    key={role}
                    className="text-2xl md:text-4xl text-purple-400 text-glow w-full flex items-center justify-center"
                    style={{ height: '4rem' }}
                  >
                    {role}
                  </h2>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            I craft exceptional digital experiences through innovative design and cutting-edge technology. 
            Specializing in full-stack development, I transform ideas into powerful, user-centric applications 
            that make a lasting impact.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <Button className="neon-gradient-bg text-black font-semibold px-8 py-4 text-lg rounded-full hover:scale-105 transition-all duration-300 hover-lift">
              <Play className="mr-2 size-5" />
              View My Work
            </Button>
            
            <Button 
              variant="outline" 
              className="glass-effect neon-border text-white hover:neon-glow px-8 py-4 text-lg rounded-full transition-all duration-300 hover-lift"
            >
              <Mail className="mr-2 size-5" />
              Let's Connect
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-effect neon-border rounded-2xl p-6 hover:neon-glow transition-all duration-300 hover-lift"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`
                }}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600">
                    <stat.icon className="size-6 text-white" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold neon-gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center space-x-6 mb-12">
            <a 
              href="#" 
              className="p-4 rounded-full glass-effect hover:neon-glow transition-all duration-300 hover-lift group"
            >
              <Github className="size-6 text-cyan-400 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="#" 
              className="p-4 rounded-full glass-effect hover:neon-glow transition-all duration-300 hover-lift group"
            >
              <Linkedin className="size-6 text-cyan-400 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="#" 
              className="p-4 rounded-full glass-effect hover:neon-glow transition-all duration-300 hover-lift group"
            >
              <Mail className="size-6 text-cyan-400 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center space-y-2 text-cyan-400 animate-bounce">
              <span className="text-sm">Scroll to explore</span>
              <ArrowDown className="size-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-4 hidden lg:block">
        <div className="glass-effect neon-border rounded-lg p-4 floating-animation">
          <Code className="size-8 text-cyan-400" />
        </div>
      </div>
      
      <div className="absolute top-1/3 right-4 hidden lg:block">
        <div className="glass-effect neon-border rounded-lg p-4 floating-animation" style={{ animationDelay: '2s' }}>
          <Star className="size-8 text-purple-400" />
        </div>
      </div>
      
      <div className="absolute bottom-1/4 left-8 hidden lg:block">
        <div className="glass-effect neon-border rounded-lg p-4 floating-animation" style={{ animationDelay: '4s' }}>
          <Zap className="size-8 text-yellow-400" />
        </div>
      </div>
    </section>
  );
}
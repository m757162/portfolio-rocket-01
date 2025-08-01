import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Eye, Filter, Star, Zap, Code, Smartphone, Globe, Database } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [visibleProjects, setVisibleProjects] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  const filters = [
    { id: 'All', label: 'All Projects', icon: Globe },
    { id: 'Web', label: 'Web Apps', icon: Code },
    { id: 'Mobile', label: 'Mobile', icon: Smartphone },
    { id: 'Full-Stack', label: 'Full-Stack', icon: Database },
  ];

  const projects = [
    {
      id: 'ecommerce-platform',
      title: 'NeonShop - E-commerce Platform',
      category: 'Full-Stack',
      description: 'A modern e-commerce platform with real-time inventory, AI-powered recommendations, and seamless payment processing.',
      longDescription: 'Built with cutting-edge technologies, this platform handles 10K+ daily users with 99.9% uptime.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'AWS'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-cyan-400 to-blue-600',
      stats: { users: '10K+', uptime: '99.9%', rating: '4.9' },
      featured: true,
    },
    {
      id: 'task-manager',
      title: 'FlowBoard - Task Management',
      category: 'Web',
      description: 'Collaborative task management with real-time updates, drag-and-drop interface, and team analytics.',
      longDescription: 'Streamlines team productivity with intuitive design and powerful collaboration features.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      technologies: ['Vue.js', 'Express.js', 'MongoDB', 'Socket.io', 'Docker'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-purple-400 to-pink-600',
      stats: { teams: '500+', tasks: '50K+', rating: '4.8' },
      featured: true,
    },
    {
      id: 'fitness-app',
      title: 'FitTracker Pro - Fitness App',
      category: 'Mobile',
      description: 'Comprehensive fitness tracking with AI coaching, social features, and wearable integration.',
      longDescription: 'Motivates users to achieve fitness goals with personalized workouts and progress tracking.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Firebase', 'ML Kit', 'HealthKit'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-green-400 to-teal-600',
      stats: { downloads: '100K+', workouts: '1M+', rating: '4.7' },
      featured: false,
    },
    {
      id: 'crypto-dashboard',
      title: 'CryptoViz - Trading Dashboard',
      category: 'Web',
      description: 'Real-time cryptocurrency trading dashboard with advanced charts and portfolio management.',
      longDescription: 'Professional-grade trading interface with real-time data and advanced analytics.',
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&h=400&fit=crop',
      technologies: ['React', 'D3.js', 'WebSocket', 'Node.js', 'Redis'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-yellow-400 to-orange-600',
      stats: { volume: '$10M+', users: '5K+', rating: '4.6' },
      featured: false,
    },
    {
      id: 'social-platform',
      title: 'ConnectHub - Social Platform',
      category: 'Full-Stack',
      description: 'Next-generation social platform with AI-powered content curation and real-time messaging.',
      longDescription: 'Bringing people together with intelligent features and seamless user experience.',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop',
      technologies: ['Next.js', 'PostgreSQL', 'GraphQL', 'Redis', 'AWS'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-pink-400 to-rose-600',
      stats: { users: '25K+', posts: '500K+', rating: '4.5' },
      featured: true,
    },
    {
      id: 'weather-app',
      title: 'WeatherNow - Weather App',
      category: 'Mobile',
      description: 'Beautiful weather app with animated backgrounds, detailed forecasts, and location-based alerts.',
      longDescription: 'Stunning visual design meets comprehensive weather data for the perfect forecast experience.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
      technologies: ['Flutter', 'OpenWeather API', 'SQLite', 'FCM'],
      githubUrl: '#',
      liveUrl: '#',
      gradient: 'from-blue-400 to-cyan-600',
      stats: { downloads: '50K+', accuracy: '95%', rating: '4.4' },
      featured: false,
    },
  ];

  const filteredProjects = selectedFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedFilter);

  const featuredProjects = projects.filter(project => project.featured);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute('data-project');
            if (projectId) {
              setTimeout(() => {
                setVisibleProjects((prev) => new Set([...prev, projectId]));
              }, Math.random() * 300);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const projectElements = sectionRef.current?.querySelectorAll('[data-project]');
    projectElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedFilter]);

  return (
    <section id="projects" ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6">
            <Code className="size-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">Featured Work</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 neon-gradient-text">
            My Projects
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Showcasing innovative solutions and cutting-edge applications built with passion and precision
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                selectedFilter === filter.id
                  ? 'neon-gradient-bg text-black'
                  : 'glass-effect text-white hover:neon-glow'
              }`}
            >
              <filter.icon className="size-4 mr-2" />
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Featured Projects */}
        {selectedFilter === 'All' && (
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-center mb-8 text-cyan-400">Featured Projects</h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.slice(0, 2).map((project, index) => (
                <Card
                  key={project.id}
                  data-project={project.id}
                  className={`overflow-hidden glass-effect neon-border group hover:neon-glow transition-all duration-500 ${
                    visibleProjects.has(project.id) ? 'animate-fadeInUp' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300`} />
                    
                    {/* Overlay Content */}
                    <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                      hoveredProject === project.id ? 'translate-y-0' : 'translate-y-4'
                    }`}>
                      <div className="flex gap-4">
                        <Button size="sm" className="glass-effect hover:neon-glow">
                          <Github className="size-4 mr-2" />
                          Code
                        </Button>
                        <Button size="sm" className="glass-effect hover:neon-glow">
                          <ExternalLink className="size-4 mr-2" />
                          Live
                        </Button>
                      </div>
                    </div>

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="neon-gradient-bg text-black">
                        <Star className="size-3 mr-1" />
                        Featured
                      </Badge>
                    </div>

                    {/* Stats */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key} className="glass-effect rounded-lg px-2 py-1">
                          <div className="text-xs text-cyan-400">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <Badge className={`bg-gradient-to-r ${project.gradient} text-white text-xs`}>
                          {project.category}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {project.longDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <Badge
                          key={tech}
                          className="glass-effect text-cyan-400 border-cyan-400/30 text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Eye className="size-3" />
                          <span>Live Preview</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="text-cyan-400 hover:neon-glow">
                          <Github className="size-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-cyan-400 hover:neon-glow">
                          <ExternalLink className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              data-project={project.id}
              className={`overflow-hidden glass-effect neon-border group hover:neon-glow transition-all duration-500 hover-lift ${
                visibleProjects.has(project.id) ? 'animate-fadeInUp' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-70 transition-opacity duration-300`} />
                
                {/* Overlay Buttons */}
                <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                  hoveredProject === project.id ? 'translate-y-0' : 'translate-y-4'
                }`}>
                  <div className="flex gap-3">
                    <Button size="sm" className="glass-effect hover:neon-glow">
                      <Github className="size-4" />
                    </Button>
                    <Button size="sm" className="glass-effect hover:neon-glow">
                      <ExternalLink className="size-4" />
                    </Button>
                  </div>
                </div>

                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="neon-gradient-bg text-black text-xs">
                      <Star className="size-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <Badge className={`bg-gradient-to-r ${project.gradient} text-white text-xs`}>
                    {project.category}
                  </Badge>
                </div>

                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge
                      key={tech}
                      className="glass-effect text-cyan-400 border-cyan-400/20 text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge className="glass-effect text-gray-400 text-xs">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-400">
                    View Project
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="p-1 text-cyan-400 hover:neon-glow">
                      <Github className="size-3" />
                    </Button>
                    <Button size="sm" variant="ghost" className="p-1 text-cyan-400 hover:neon-glow">
                      <ExternalLink className="size-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button className="neon-gradient-bg text-black font-semibold px-8 py-4 rounded-full hover:scale-105 transition-all duration-300">
            <Zap className="mr-2 size-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
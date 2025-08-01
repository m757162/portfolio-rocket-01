import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Download, FileText, Code, Palette, BookOpen, Star, Users, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Resources() {
  const resources = [
    {
      title: 'React Component Library Starter',
      description: 'A complete boilerplate for building your own React component library with TypeScript, Storybook, and automated testing.',
      category: 'Template',
      type: 'GitHub Repository',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
      icon: Code,
      downloads: '2.3K',
      rating: 4.8,
      gradient: 'from-blue-500 to-purple-600',
      tags: ['React', 'TypeScript', 'Storybook', 'Jest'],
      featured: true
    },
    {
      title: 'Full-Stack Development Checklist',
      description: 'Comprehensive checklist covering everything from project setup to deployment for modern web applications.',
      category: 'Guide',
      type: 'PDF Download',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop',
      icon: FileText,
      downloads: '5.1K',
      rating: 4.9,
      gradient: 'from-green-500 to-teal-600',
      tags: ['Checklist', 'Best Practices', 'Development'],
      featured: true
    },
    {
      title: 'Modern CSS Grid Layout System',
      description: 'A flexible CSS Grid system with utility classes and components for rapid responsive design development.',
      category: 'CSS Framework',
      type: 'Download Package',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      icon: Palette,
      downloads: '1.8K',
      rating: 4.7,
      gradient: 'from-pink-500 to-rose-600',
      tags: ['CSS', 'Grid', 'Responsive', 'Utilities'],
      featured: false
    },
    {
      title: 'API Documentation Template',
      description: 'Beautiful and comprehensive API documentation template built with modern design principles and interactive examples.',
      category: 'Template',
      type: 'HTML/CSS/JS',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop',
      icon: BookOpen,
      downloads: '3.4K',
      rating: 4.6,
      gradient: 'from-orange-500 to-red-600',
      tags: ['Documentation', 'API', 'Template', 'Interactive'],
      featured: false
    },
    {
      title: 'TypeScript Configuration Guide',
      description: 'Complete guide with optimal TypeScript configurations for different project types including React, Node.js, and more.',
      category: 'Guide',
      type: 'PDF + Config Files',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop',
      icon: FileText,
      downloads: '4.2K',
      rating: 4.8,
      gradient: 'from-indigo-500 to-purple-600',
      tags: ['TypeScript', 'Configuration', 'Setup', 'Best Practices'],
      featured: false
    },
    {
      title: 'Performance Optimization Toolkit',
      description: 'Collection of tools, scripts, and guides for optimizing web application performance including bundle analysis and monitoring.',
      category: 'Toolkit',
      type: 'Scripts + Guide',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      icon: Code,
      downloads: '2.7K',
      rating: 4.9,
      gradient: 'from-cyan-500 to-blue-600',
      tags: ['Performance', 'Optimization', 'Tools', 'Monitoring'],
      featured: true
    },
    {
      title: 'Responsive Email Template Collection',
      description: 'Set of 10 professionally designed, mobile-responsive email templates for newsletters, transactional emails, and marketing.',
      category: 'Template',
      type: 'HTML Templates',
      image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop',
      icon: Palette,
      downloads: '3.9K',
      rating: 4.5,
      gradient: 'from-yellow-500 to-orange-600',
      tags: ['Email', 'Templates', 'Responsive', 'Marketing'],
      featured: false
    },
    {
      title: 'Development Environment Setup Scripts',
      description: 'Automated scripts for setting up development environments on macOS, Windows, and Linux with all essential tools.',
      category: 'Scripts',
      type: 'Shell Scripts',
      image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&h=300&fit=crop',
      icon: Code,
      downloads: '1.5K',
      rating: 4.4,
      gradient: 'from-purple-500 to-pink-600',
      tags: ['Setup', 'Automation', 'Development', 'Tools'],
      featured: false
    },
    {
      title: 'UI Component Design System',
      description: 'Complete design system with Figma file, design tokens, and React components following modern design principles.',
      category: 'Design System',
      type: 'Figma + Code',
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=300&fit=crop',
      icon: Palette,
      downloads: '6.2K',
      rating: 4.9,
      gradient: 'from-teal-500 to-cyan-600',
      tags: ['Design System', 'Figma', 'Components', 'Tokens'],
      featured: true
    }
  ];

  const categories = ['All', 'Template', 'Guide', 'CSS Framework', 'Toolkit', 'Scripts', 'Design System'];
  
  const featuredResources = resources.filter(resource => resource.featured);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-gradient-to-br from-secondary/15 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Free Resources</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Boost your development workflow with these free templates, guides, and tools. 
            Everything you need to build better applications faster.
          </p>
        </div>

        {/* Resource Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <Card className="p-6 text-center border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
            <div className="text-2xl gradient-text mb-2">25+</div>
            <div className="text-sm text-muted-foreground">Free Resources</div>
          </Card>
          <Card className="p-6 text-center border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
            <div className="text-2xl gradient-text mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Total Downloads</div>
          </Card>
          <Card className="p-6 text-center border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
            <div className="text-2xl gradient-text mb-2">4.8/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </Card>
          <Card className="p-6 text-center border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
            <div className="text-2xl gradient-text mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Free Forever</div>
          </Card>
        </div>

        {/* Featured Resources */}
        <div className="mb-16">
          <h3 className="text-2xl mb-8 text-center">Featured Resources</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredResources.map((resource, index) => (
              <Card key={resource.title} className="overflow-hidden border-0 colorful-shadow hover:colorful-glow transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${resource.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                  <Badge className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 border-0">
                    Featured
                  </Badge>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    <Star className="size-3 fill-yellow-400 text-yellow-400" />
                    {resource.rating}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-2 bg-gradient-to-r ${resource.gradient} rounded-lg`}>
                      <resource.icon className="size-4 text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {resource.category}
                    </Badge>
                  </div>
                  
                  <h4 className="mb-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {resource.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 3).map((tag, i) => (
                      <Badge key={tag} variant="secondary" className="text-xs"
                        style={{ 
                          background: `linear-gradient(135deg, hsl(${200 + i * 30}, 60%, 90%), hsl(${220 + i * 30}, 60%, 85%))`,
                          color: `hsl(${200 + i * 30}, 60%, 30%)`,
                          border: 'none'
                        }}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Download className="size-3" />
                        {resource.downloads}
                      </div>
                      <div>{resource.type}</div>
                    </div>
                    <Button size="sm" className={`bg-gradient-to-r ${resource.gradient} hover:opacity-90 transition-opacity`}>
                      <Download className="size-3 mr-1" />
                      Free
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* All Resources */}
        <div className="mb-16">
          <h3 className="text-2xl mb-8 text-center">All Resources</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.filter(resource => !resource.featured).map((resource, index) => (
              <Card key={resource.title} className="overflow-hidden border-0 colorful-shadow hover:colorful-glow transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${resource.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    <Star className="size-3 fill-yellow-400 text-yellow-400" />
                    {resource.rating}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-2 bg-gradient-to-r ${resource.gradient} rounded-lg`}>
                      <resource.icon className="size-4 text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {resource.category}
                    </Badge>
                  </div>
                  
                  <h4 className="mb-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {resource.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 3).map((tag, i) => (
                      <Badge key={tag} variant="secondary" className="text-xs"
                        style={{ 
                          background: `linear-gradient(135deg, hsl(${200 + i * 30}, 60%, 90%), hsl(${220 + i * 30}, 60%, 85%))`,
                          color: `hsl(${200 + i * 30}, 60%, 30%)`,
                          border: 'none'
                        }}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Download className="size-3" />
                        {resource.downloads}
                      </div>
                      <div>{resource.type}</div>
                    </div>
                    <Button size="sm" className={`bg-gradient-to-r ${resource.gradient} hover:opacity-90 transition-opacity`}>
                      <Download className="size-3 mr-1" />
                      Free
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="p-8 text-center border-0 colorful-shadow bg-gradient-to-br from-primary/5 to-accent/5">
          <h4 className="text-2xl mb-4">Want More Resources?</h4>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Subscribe to my newsletter to get notified when I release new templates, guides, and tools. 
            Plus, get exclusive access to premium resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Button className="gradient-bg colorful-shadow hover:colorful-glow">
              Get Updates
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
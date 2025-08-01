import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Mail, Phone, MapPin, Send, Clock, Calendar, MessageSquare, Video, Linkedin, Github } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    timeline: '',
    projectType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    toast.success('Message sent successfully! I\'ll get back to you within 24 hours.');
    setFormData({ 
      name: '', 
      email: '', 
      company: '',
      budget: '',
      timeline: '',
      projectType: '',
      message: '' 
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'john.doe@example.com',
      href: 'mailto:john.doe@example.com',
      gradient: 'from-blue-500 to-purple-600',
      description: 'Best for project inquiries'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      gradient: 'from-green-500 to-teal-600',
      description: 'Available Mon-Fri, 9 AM - 6 PM PST'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'San Francisco, CA',
      href: '#',
      gradient: 'from-orange-500 to-red-600',
      description: 'Open to remote & local projects'
    },
    {
      icon: Video,
      label: 'Video Call',
      value: 'Schedule a Meeting',
      href: '#',
      gradient: 'from-purple-500 to-pink-600',
      description: 'Free 30-min consultation'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '/in/johndoe',
      href: '#',
      gradient: 'from-blue-600 to-blue-700',
      description: 'Professional networking'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@johndoe',
      href: '#',
      gradient: 'from-gray-700 to-gray-900',
      description: 'Check out my code'
    },
  ];

  const faqs = [
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on complexity. A simple website takes 2-4 weeks, while complex web applications can take 8-16 weeks. I provide detailed timelines during our initial consultation.'
    },
    {
      question: 'Do you work with startups and small businesses?',
      answer: 'Absolutely! I work with businesses of all sizes, from early-stage startups to established enterprises. I offer flexible pricing and payment plans to accommodate different budgets.'
    },
    {
      question: 'What technologies do you specialize in?',
      answer: 'I specialize in React, Next.js, Node.js, TypeScript, and modern web technologies. I also have experience with mobile development, cloud platforms, and various databases.'
    },
    {
      question: 'Do you provide ongoing maintenance and support?',
      answer: 'Yes! I offer various maintenance packages including bug fixes, security updates, feature enhancements, and performance optimization. Most clients opt for ongoing support to keep their applications running smoothly.'
    },
    {
      question: 'Can you help with existing projects?',
      answer: 'Definitely! I can help with code reviews, performance optimization, feature additions, bug fixes, and modernizing legacy applications. I\'m experienced in working with existing codebases.'
    },
    {
      question: 'What is your payment structure?',
      answer: 'I typically work with a 50% upfront payment and 50% upon completion for smaller projects. For larger projects, I can set up milestone-based payments. I accept various payment methods including bank transfers and digital payments.'
    },
  ];

  const projectTypes = [
    'Web Application Development',
    'Mobile App Development',
    'E-commerce Platform',
    'UI/UX Design',
    'Technical Consulting',
    'Maintenance & Support',
    'Code Review & Optimization',
    'Other'
  ];

  const budgetRanges = [
    'Under $5,000',
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000 - $50,000',
    '$50,000+',
    'Not sure yet'
  ];

  const timelines = [
    'ASAP',
    '1-2 months',
    '3-6 months',
    '6+ months',
    'Flexible'
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-56 h-56 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/2 w-32 h-32 bg-gradient-to-br from-green-400/20 to-teal-400/20 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Get In Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your project to life? Let's discuss your goals and create something amazing together. I respond to all inquiries within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl mb-6 gradient-text">Let's Start a Conversation</h3>
            <p className="text-muted-foreground mb-8">
              I'm always excited to take on new challenges and collaborate with passionate individuals and teams. 
              Whether you have a specific project in mind or just want to explore possibilities, I'd love to hear from you.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-3 group p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`size-10 bg-gradient-to-r ${info.gradient} rounded-lg flex items-center justify-center colorful-shadow group-hover:colorful-glow transition-all duration-300`}>
                    <info.icon className="size-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-muted-foreground">{info.label}</div>
                    <a
                      href={info.href}
                      className="hover:text-primary transition-colors block truncate"
                    >
                      {info.value}
                    </a>
                    <div className="text-xs text-muted-foreground">{info.description}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="size-5 text-primary" />
                <h4 className="text-primary">Office Hours</h4>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 2:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-primary">Why Choose Me?</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                  5+ years of professional experience
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-teal-600 rounded-full"></div>
                  75+ successful projects delivered
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-full"></div>
                  100% client satisfaction rate
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full"></div>
                  Ongoing support and maintenance
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
                  Latest technologies and best practices
                </li>
              </ul>
            </div>
          </div>

          <Card className="p-8 border-0 colorful-shadow hover:colorful-glow transition-all duration-300 bg-gradient-to-br from-card to-card/80">
            <div className="mb-6">
              <h4 className="text-xl gradient-text">Tell me about your project</h4>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-2"></div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 text-primary">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="border-primary/20 focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-primary">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="border-primary/20 focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm mb-2 text-primary">
                  Company/Organization
                </label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name (optional)"
                  className="border-primary/20 focus:border-primary/50 focus:ring-primary/20"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm mb-2 text-primary">Project Type</label>
                  <Select onValueChange={(value) => handleSelectChange('projectType', value)}>
                    <SelectTrigger className="border-primary/20 focus:border-primary/50">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-primary">Budget Range</label>
                  <Select onValueChange={(value) => handleSelectChange('budget', value)}>
                    <SelectTrigger className="border-primary/20 focus:border-primary/50">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range} value={range}>{range}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-primary">Timeline</label>
                  <Select onValueChange={(value) => handleSelectChange('timeline', value)}>
                    <SelectTrigger className="border-primary/20 focus:border-primary/50">
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent>
                      {timelines.map((timeline) => (
                        <SelectItem key={timeline} value={timeline}>{timeline}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm mb-2 text-primary">
                  Project Details *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project goals, requirements, and any specific features you need..."
                  className="border-primary/20 focus:border-primary/50 focus:ring-primary/20"
                />
              </div>
              
              <Button type="submit" className="w-full gradient-bg colorful-shadow hover:colorful-glow transition-all duration-300">
                Send Project Inquiry
                <Send className="ml-2 size-4" />
              </Button>
            </form>
          </Card>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-2xl mb-8 text-center">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 border-0 colorful-shadow hover:colorful-glow transition-all duration-300">
                <h4 className="text-primary mb-3">{faq.question}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
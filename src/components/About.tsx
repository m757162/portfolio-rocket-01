import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Award, Users, Target, Calendar, MapPin, Briefcase, GraduationCap, Zap } from 'lucide-react';

export function About() {
  const stats = [
    { label: 'Years Experience', value: '5+', icon: Target },
    { label: 'Projects Completed', value: '75+', icon: Award },
    { label: 'Happy Clients', value: '50+', icon: Users },
    { label: 'Code Commits', value: '2500+', icon: Star },
  ];

  const interests = [
    'Web Development', 'UI/UX Design', 'Mobile Apps', 'Cloud Computing',
    'Machine Learning', 'Open Source', 'DevOps', 'Blockchain',
    'Photography', 'Travel', 'Coffee', 'Gaming', 'Reading', 'Fitness'
  ];

  const journeySteps = [
    {
      year: '2018',
      title: 'The Beginning',
      role: 'Computer Science Student',
      icon: GraduationCap,
      location: 'University of California',
      description: 'Started my journey in computer science. Built my first website for a local bakery using HTML, CSS, and JavaScript. The excitement of seeing my code come to life sparked my passion for web development.',
      highlights: ['First HTML/CSS website', 'JavaScript fundamentals', 'Database basics'],
      gradient: 'from-cyan-400 to-blue-600'
    },
    {
      year: '2019',
      title: 'First Steps into React',
      role: 'Freelance Developer',
      icon: Briefcase,
      location: 'Remote',
      description: 'Discovered React and fell in love with component-based architecture. Started taking on small freelance projects while still in college. Built my first e-commerce site and learned about state management.',
      highlights: ['React fundamentals', 'First freelance projects', 'E-commerce development'],
      gradient: 'from-purple-400 to-pink-600'
    },
    {
      year: '2020',
      title: 'Full-Stack Journey',
      role: 'Junior Developer',
      icon: Briefcase,
      location: 'TechStart Inc.',
      description: 'Joined my first tech company as a junior developer. Learned backend development with Node.js and databases. Worked on a team building a SaaS platform that served 10,000+ users.',
      highlights: ['Node.js & Express', 'Database design', 'Team collaboration', 'Agile methodology'],
      gradient: 'from-green-400 to-teal-600'
    },
    {
      year: '2021',
      title: 'Growth & Leadership',
      role: 'Mid-Level Developer',
      icon: Briefcase,
      location: 'InnovateTech Solutions',
      description: 'Promoted to mid-level developer. Started mentoring junior developers and leading small projects. Specialized in React ecosystem and modern web technologies. Contributed to open source projects.',
      highlights: ['Team leadership', 'Mentoring', 'Open source contributions', 'TypeScript mastery'],
      gradient: 'from-yellow-400 to-orange-600'
    },
    {
      year: '2022',
      title: 'Entrepreneurial Spirit',
      role: 'Senior Developer & Consultant',
      icon: Briefcase,
      location: 'Multiple Companies',
      description: 'Became a senior developer and started consulting for startups. Helped 3 startups build their MVP from scratch. Earned AWS certification and expanded into cloud architecture.',
      highlights: ['AWS certification', 'Startup consulting', 'Cloud architecture', 'MVP development'],
      gradient: 'from-pink-400 to-rose-600'
    },
    {
      year: '2023',
      title: 'Full-Stack Expertise',
      role: 'Technical Lead',
      icon: Award,
      location: 'GlobalTech Corp',
      description: 'Led a team of 8 developers building enterprise applications. Architected scalable solutions serving millions of users. Recognized as "Developer of the Year" and became a Google Developer Expert.',
      highlights: ['Technical leadership', 'Enterprise architecture', 'Google Developer Expert', 'Performance optimization'],
      gradient: 'from-indigo-400 to-purple-600'
    },
    {
      year: '2024',
      title: 'Independent Success',
      role: 'Freelance Developer & Consultant',
      icon: Star,
      location: 'San Francisco, CA',
      description: 'Went independent to focus on high-impact projects. Building cutting-edge applications for Fortune 500 companies and innovative startups. Passionate about creating digital experiences that make a difference.',
      highlights: ['Independent consulting', 'Fortune 500 projects', 'Cutting-edge technologies', 'Digital innovation'],
      gradient: 'from-cyan-400 to-purple-600'
    }
  ];

  const achievements = [
    {
      title: 'AWS Certified Solutions Architect',
      year: '2023',
      description: 'Professional certification in cloud architecture and design'
    },
    {
      title: 'Google Developer Expert',
      year: '2022',
      description: 'Recognized expert in web technologies and JavaScript'
    },
    {
      title: 'Top 1% Stack Overflow Contributor',
      year: '2021',
      description: 'Active community member helping developers worldwide'
    },
    {
      title: 'Published Technical Author',
      year: '2020',
      description: 'Articles featured in major tech publications'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager at TechCorp',
      content: 'Alex delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise made our project a huge success.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'CEO at StartupXYZ',
      content: 'Working with Alex was a game-changer for our startup. He built our entire web application from scratch and exceeded all expectations.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Design Lead at CreativeStudio',
      content: 'Alex perfectly translated our designs into beautiful, functional code. His collaboration skills and technical knowledge are outstanding.',
      rating: 5
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6">
            <Users className="size-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">Get to Know Me</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 neon-gradient-text">About Me</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Passionate developer crafting digital experiences with cutting-edge technology and creative innovation
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={stat.label} className="p-6 text-center glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                  }}>
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full">
                  <stat.icon className="size-6 text-white" />
                </div>
              </div>
              <div className="text-3xl neon-gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* My Journey Section - Enhanced with Fixed Timeline */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6">
              <Zap className="size-4 text-yellow-400" />
              <span className="text-sm text-cyan-400">Professional Evolution</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-4 neon-gradient-text">My Journey</h3>
            <p className="text-gray-300 max-w-3xl mx-auto">
              From a curious computer science student to a seasoned full-stack developer, here's the story of my professional growth and the milestones that shaped my career.
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Fixed Timeline line - only between first and last items */}
            <div className="hidden md:block absolute left-1/2 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-400 via-yellow-400 to-pink-400 transform -translate-x-px" 
                 style={{ 
                   top: '4rem', // Start from first timeline dot
                   bottom: '4rem' // End at last timeline dot
                 }}>
            </div>

            <div className="space-y-12">
              {journeySteps.map((step, index) => (
                <div key={step.year} className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Timeline dot */}
                  <div className={`hidden md:block absolute left-1/2 w-8 h-8 bg-gradient-to-r ${step.gradient} rounded-full transform -translate-x-4 flex items-center justify-center z-10 border-4 border-background`} style={{ top: '4rem' }}>
                    <step.icon className="size-4 text-white" />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className={`p-6 glass-effect neon-border hover:neon-glow transition-all duration-500 hover-lift ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}
                          style={{
                            animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                          }}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className={`inline-block px-3 py-1 bg-gradient-to-r ${step.gradient} text-white rounded-full text-sm mb-2`}>
                            {step.year}
                          </div>
                          <h4 className="text-xl mb-1 text-white">{step.title}</h4>
                          <p className="text-cyan-400 text-sm mb-1">{step.role}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPin className="size-3" />
                            {step.location}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {step.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {step.highlights.map((highlight, i) => (
                          <Badge key={highlight} className="glass-effect text-cyan-400 border-cyan-400/30 text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="mb-16">
          <h4 className="text-xl mb-6 text-center text-cyan-400">Interests &amp; Hobbies</h4>
          <div className="flex flex-wrap gap-3 justify-center">
            {interests.map((interest, index) => (
              <Badge key={interest} className="glass-effect hover:neon-glow transition-all duration-300 hover-lift px-4 py-2 text-cyan-400 border-cyan-400/30">
                {interest}
              </Badge>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mb-16">
          <h3 className="text-2xl mb-8 text-center text-cyan-400">Achievements &amp; Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={achievement.title} className="p-6 glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift"
                    style={{
                      animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                    }}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Award className="size-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-1 text-white">{achievement.title}</h4>
                    <p className="text-sm text-cyan-400 mb-2">{achievement.year}</p>
                    <p className="text-sm text-gray-300">{achievement.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div>
          <h3 className="text-2xl mb-8 text-center text-cyan-400">What Clients Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.name} className="p-6 glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift"
                    style={{
                      animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                    }}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <p className="text-sm text-white">{testimonial.name}</p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
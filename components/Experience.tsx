import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, MapPin, Calendar, Award, Zap } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      company: 'GlobalTech Corporation',
      position: 'Senior Full-Stack Developer & Technical Lead',
      location: 'San Francisco, CA',
      startDate: '2022-03',
      endDate: 'Present',
      type: 'Full-time',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=80&h=80&fit=crop',
      description: 'Led a team of 8 developers building enterprise-grade web applications serving 2M+ users. Architected and implemented scalable microservices infrastructure on AWS.',
      achievements: [
        'Reduced application load time by 60% through performance optimization',
        'Led migration from monolith to microservices architecture',
        'Mentored 12 junior developers and conducted 100+ code reviews',
        'Implemented CI/CD pipeline reducing deployment time by 80%',
        'Recognized as "Developer of the Year 2023"'
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'PostgreSQL', 'Redis', 'GraphQL'],
      gradient: 'from-cyan-400 to-blue-600',
      current: true
    },
    {
      company: 'InnovateTech Solutions',
      position: 'Mid-Level Full-Stack Developer',
      location: 'Remote',
      startDate: '2020-08',
      endDate: '2022-02',
      type: 'Full-time',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop',
      description: 'Developed and maintained multiple client applications using modern web technologies. Specialized in React ecosystem and API development.',
      achievements: [
        'Built 15+ responsive web applications from scratch',
        'Improved code coverage from 40% to 85% across all projects',
        'Collaborated with design team to create reusable component library',
        'Reduced bug reports by 45% through improved testing practices',
        'Led adoption of TypeScript across development team'
      ],
      technologies: ['React', 'Vue.js', 'Node.js', 'TypeScript', 'MongoDB', 'Express.js', 'Tailwind CSS'],
      gradient: 'from-purple-400 to-pink-600'
    },
    {
      company: 'TechStart Inc.',
      position: 'Junior Full-Stack Developer',
      location: 'New York, NY',
      startDate: '2019-06',
      endDate: '2020-07',
      type: 'Full-time',
      logo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop',
      description: 'Started my professional journey developing SaaS platforms. Gained experience in full-stack development and agile methodologies.',
      achievements: [
        'Contributed to platform serving 10,000+ active users',
        'Implemented real-time chat feature using Socket.io',
        'Developed automated testing suite improving deployment confidence',
        'Participated in 50+ sprint planning and retrospective meetings',
        'Earned internal certification in Agile development practices'
      ],
      technologies: ['JavaScript', 'React', 'Node.js', 'MySQL', 'Socket.io', 'Bootstrap', 'Git'],
      gradient: 'from-green-400 to-teal-600'
    },
    {
      company: 'Freelance',
      position: 'Web Developer',
      location: 'Remote',
      startDate: '2018-01',
      endDate: '2019-05',
      type: 'Freelance',
      logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=80&h=80&fit=crop',
      description: 'Provided web development services to local businesses and startups. Built custom websites and e-commerce solutions.',
      achievements: [
        'Completed 25+ successful projects for diverse clients',
        'Maintained 100% client satisfaction rate',
        'Built first e-commerce platform generating $50K+ revenue',
        'Established long-term relationships with 5 recurring clients',
        'Learned modern development practices through self-study'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'jQuery', 'MySQL'],
      gradient: 'from-yellow-400 to-orange-600'
    }
  ];

  const calculateDuration = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = end === 'Present' ? new Date() : new Date(end);
    const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 + 
                  (endDate.getMonth() - startDate.getMonth());
    
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(months / 12);
      const remainingMonths = months % 12;
      let result = `${years} year${years !== 1 ? 's' : ''}`;
      if (remainingMonths > 0) {
        result += ` ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
      }
      return result;
    }
  };

  const formatDate = (dateString: string) => {
    if (dateString === 'Present') return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6">
            <Zap className="size-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">Professional Journey</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 neon-gradient-text">
            Work Experience
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A detailed look at my professional journey and the impact I've made throughout my career
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Fixed Timeline line - only between first and last items */}
          <div className="hidden md:block absolute left-1/2 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-400 to-yellow-400 transform -translate-x-px" 
               style={{ 
                 top: '4rem', // Start from first timeline dot
                 bottom: '4rem' // End at last timeline dot
               }}>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={`${exp.company}-${exp.startDate}`} className={`relative flex flex-col md:flex-row items-start gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline dot */}
                <div className={`hidden md:block absolute left-1/2 w-6 h-6 bg-gradient-to-r ${exp.gradient} rounded-full transform -translate-x-3 border-4 border-background z-10`} style={{ top: '4rem' }}>
                  {exp.current && (
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full animate-ping"></div>
                  )}
                </div>

                {/* Content */}
                <div className={`flex-1 w-full ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <Card className={`p-8 glass-effect neon-border hover:neon-glow transition-all duration-500 hover-lift ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}
                        style={{
                          animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`
                        }}>
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 bg-gradient-to-r ${exp.gradient} rounded-xl p-0.5`}>
                          <div className="w-full h-full bg-background rounded-xl flex items-center justify-center overflow-hidden">
                            <img 
                              src={exp.logo} 
                              alt={exp.company}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl text-white">{exp.position}</h3>
                          {exp.current && (
                            <Badge className="neon-gradient-bg text-black text-xs">
                              Current
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1 text-cyan-400 mb-2">
                          <Building2 className="size-4" />
                          <span>{exp.company}</span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                          <div className="flex items-center gap-1">
                            <MapPin className="size-3" />
                            {exp.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="size-3" />
                            {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                          </div>
                          <Badge className={`bg-gradient-to-r ${exp.gradient} text-white text-xs`}>
                            {calculateDuration(exp.startDate, exp.endDate)}
                          </Badge>
                          <Badge variant="outline" className="text-xs border-cyan-400/30 text-cyan-400">
                            {exp.type}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Key Achievements */}
                    <div className="mb-6">
                      <h4 className="text-sm text-cyan-400 mb-3 flex items-center gap-2">
                        <Award className="size-4" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm text-cyan-400 mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <Badge key={tech} className="glass-effect text-cyan-400 border-cyan-400/20 text-xs hover:neon-glow transition-all duration-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift">
            <div className="text-2xl neon-gradient-text mb-2">5+</div>
            <div className="text-sm text-gray-400">Years Experience</div>
          </Card>
          <Card className="p-6 text-center glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift">
            <div className="text-2xl neon-gradient-text mb-2">4</div>
            <div className="text-sm text-gray-400">Companies</div>
          </Card>
          <Card className="p-6 text-center glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift">
            <div className="text-2xl neon-gradient-text mb-2">75+</div>
            <div className="text-sm text-gray-400">Projects Led</div>
          </Card>
          <Card className="p-6 text-center glass-effect neon-border hover:neon-glow transition-all duration-300 hover-lift">
            <div className="text-2xl neon-gradient-text mb-2">20+</div>
            <div className="text-sm text-gray-400">Developers Mentored</div>
          </Card>
        </div>
      </div>
    </section>
  );
}
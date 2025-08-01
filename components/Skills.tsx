import { useState, useEffect, useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Code, Database, Palette, Smartphone, Cloud, Shield, Zap, Star } from 'lucide-react';

export function Skills() {
  const [visibleSkills, setVisibleSkills] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState('Frontend');
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories = [
    {
      id: 'Frontend',
      title: 'Frontend Development',
      icon: Code,
      gradient: 'from-cyan-400 to-blue-600',
      skills: [
        { name: 'React/Next.js', level: 95, color: 'cyan' },
        { name: 'TypeScript', level: 92, color: 'blue' },
        { name: 'Vue.js', level: 88, color: 'green' },
        { name: 'Tailwind CSS', level: 96, color: 'teal' },
        { name: 'JavaScript', level: 94, color: 'yellow' },
        { name: 'HTML/CSS', level: 98, color: 'orange' },
      ],
    },
    {
      id: 'Backend',
      title: 'Backend Development',
      icon: Database,
      gradient: 'from-purple-400 to-pink-600',
      skills: [
        { name: 'Node.js', level: 90, color: 'green' },
        { name: 'Python', level: 88, color: 'blue' },
        { name: 'PostgreSQL', level: 85, color: 'indigo' },
        { name: 'MongoDB', level: 82, color: 'green' },
        { name: 'GraphQL', level: 84, color: 'pink' },
        { name: 'REST APIs', level: 92, color: 'purple' },
      ],
    },
    {
      id: 'Design',
      title: 'UI/UX Design',
      icon: Palette,
      gradient: 'from-pink-400 to-rose-600',
      skills: [
        { name: 'Figma', level: 90, color: 'purple' },
        { name: 'Adobe Suite', level: 85, color: 'red' },
        { name: 'Prototyping', level: 88, color: 'pink' },
        { name: 'User Research', level: 80, color: 'violet' },
        { name: 'Design Systems', level: 92, color: 'fuchsia' },
        { name: 'Wireframing', level: 87, color: 'rose' },
      ],
    },
    {
      id: 'Mobile',
      title: 'Mobile Development',
      icon: Smartphone,
      gradient: 'from-green-400 to-teal-600',
      skills: [
        { name: 'React Native', level: 85, color: 'cyan' },
        { name: 'Flutter', level: 78, color: 'blue' },
        { name: 'iOS (Swift)', level: 72, color: 'gray' },
        { name: 'Android', level: 75, color: 'green' },
        { name: 'Expo', level: 88, color: 'black' },
        { name: 'App Store', level: 80, color: 'blue' },
      ],
    },
    {
      id: 'Cloud',
      title: 'Cloud & DevOps',
      icon: Cloud,
      gradient: 'from-yellow-400 to-orange-600',
      skills: [
        { name: 'AWS', level: 86, color: 'orange' },
        { name: 'Docker', level: 88, color: 'blue' },
        { name: 'Kubernetes', level: 75, color: 'blue' },
        { name: 'CI/CD', level: 83, color: 'green' },
        { name: 'Terraform', level: 72, color: 'purple' },
        { name: 'Monitoring', level: 78, color: 'red' },
      ],
    },
    {
      id: 'Security',
      title: 'Security & Testing',
      icon: Shield,
      gradient: 'from-red-400 to-pink-600',
      skills: [
        { name: 'Jest/Testing', level: 88, color: 'red' },
        { name: 'Cypress', level: 82, color: 'gray' },
        { name: 'Security', level: 85, color: 'red' },
        { name: 'OAuth/JWT', level: 90, color: 'green' },
        { name: 'Code Review', level: 92, color: 'blue' },
        { name: 'Performance', level: 80, color: 'yellow' },
      ],
    },
  ];

  const topSkills = [
    { name: 'React', level: 95, icon: '⚛️' },
    { name: 'TypeScript', level: 92, icon: '🔷' },
    { name: 'Node.js', level: 90, icon: '🟢' },
    { name: 'Tailwind', level: 96, icon: '🎨' },
    { name: 'AWS', level: 86, icon: '☁️' },
    { name: 'PostgreSQL', level: 85, icon: '🐘' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillName = entry.target.getAttribute('data-skill');
            if (skillName) {
              setTimeout(() => {
                setVisibleSkills((prev) => new Set([...prev, skillName]));
              }, Math.random() * 500);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    const skillElements = sectionRef.current?.querySelectorAll('[data-skill]');
    skillElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedCategory]);

  const selectedCategoryData = skillCategories.find(cat => cat.id === selectedCategory)!;

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect neon-border mb-6">
            <Zap className="size-4 text-yellow-400" />
            <span className="text-sm text-cyan-400">Technical Expertise</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 neon-gradient-text">
            Skills & Technologies
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Mastering the latest technologies to build exceptional digital experiences
          </p>
        </div>

        {/* Top Skills Showcase */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-cyan-400">Top Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {topSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="glass-effect neon-border rounded-2xl p-6 text-center hover:neon-glow transition-all duration-300 hover-lift group"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <div className="text-sm font-medium text-white mb-2">{skill.name}</div>
                <div className="text-xs text-cyan-400">{skill.level}%</div>
                <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-purple-600 h-1 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'neon-gradient-bg text-black'
                  : 'glass-effect text-white hover:neon-glow'
              }`}
            >
              <category.icon className="size-4 mr-2" />
              {category.title}
            </Button>
          ))}
        </div>

        {/* Selected Category Skills */}
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect neon-border p-8 hover:neon-glow transition-all duration-300">
            <div className="text-center mb-8">
              <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${selectedCategoryData.gradient} mb-4`}>
                <selectedCategoryData.icon className="size-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{selectedCategoryData.title}</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {selectedCategoryData.skills.map((skill, index) => (
                <div
                  key={skill.name}
                  data-skill={skill.name}
                  className="space-y-3"
                  style={{
                    animation: `slideInFromLeft 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{skill.name}</span>
                    <Badge className={`bg-${skill.color}-500/20 text-${skill.color}-400 border-${skill.color}-500/30`}>
                      {skill.level}%
                    </Badge>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-${skill.color}-400 to-${skill.color}-600 rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: visibleSkills.has(skill.name) ? `${skill.level}%` : '0%',
                          boxShadow: `0 0 10px rgba(${skill.color === 'cyan' ? '0, 255, 255' : '255, 0, 255'}, 0.5)`
                        }}
                      />
                    </div>
                    <div
                      className={`absolute top-0 h-full w-1 bg-white rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        left: visibleSkills.has(skill.name) ? `${skill.level}%` : '0%',
                        boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Skills Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'MongoDB', 'Figma', 'Next.js', 'Vue.js', 'PostgreSQL'].map((tech, index) => (
            <div
              key={tech}
              className="glass-effect neon-border rounded-lg p-4 text-center hover:neon-glow transition-all duration-300 hover-lift group"
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
              }}
            >
              <div className="text-cyan-400 group-hover:text-white transition-colors text-sm font-medium">
                {tech}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button className="neon-gradient-bg text-black font-semibold px-8 py-4 rounded-full hover:scale-105 transition-all duration-300">
            <Star className="mr-2 size-5" />
            View My Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
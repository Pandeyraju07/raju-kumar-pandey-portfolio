import React from 'react';
import { 
  CodeXml, 
  Server, 
  Globe, 
  Database, 
  GitBranch, 
  Shield, 
  Coffee, 
  Layers, 
  Lock, 
  Zap, 
  Smartphone, 
  Boxes, 
  Flame, 
  Container, 
  Rocket, 
  Cable,
  FolderGit2
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      name: 'Backend Development',
      description: 'Building secure, high-throughput backend services',
      icon: <Server className="h-6 w-6 text-primary" />,
      skills: [
        { name: 'Java 17', icon: <Coffee className="h-5 w-5 text-primary" /> },
        { name: 'Spring Boot 3', icon: <Layers className="h-5 w-5 text-primary" /> },
        { name: 'Spring Security (JWT)', icon: <Lock className="h-5 w-5 text-primary" /> },
        { name: 'RESTful APIs', icon: <Zap className="h-5 w-5 text-primary" /> },
        { name: 'RabbitMQ (AMQP)', icon: <Layers className="h-5 w-5 text-primary" /> },
        { name: 'Microservices', icon: <Boxes className="h-5 w-5 text-primary" /> }
      ]
    },
    {
      name: 'Mobile & Frontend',
      description: 'Native Android apps and modern responsive clients',
      icon: <Globe className="h-6 w-6 text-primary" />,
      skills: [
        { name: 'Kotlin', icon: <Smartphone className="h-5 w-5 text-primary" /> },
        { name: 'Jetpack Compose', icon: <Boxes className="h-5 w-5 text-primary" /> },
        { name: 'MVVM Architecture', icon: <Layers className="h-5 w-5 text-primary" /> },
        { name: 'Retrofit 2 & Coroutines', icon: <Zap className="h-5 w-5 text-primary" /> },
        { name: 'Android SDK', icon: <Smartphone className="h-5 w-5 text-primary" /> },
        { name: 'HTML5 & Tailwind CSS', icon: <Globe className="h-5 w-5 text-primary" /> }
      ]
    },
    {
      name: 'Database & Caching',
      description: 'Designing transactional data storage & caching layers',
      icon: <Database className="h-6 w-6 text-primary" />,
      skills: [
        { name: 'MySQL 8', icon: <Database className="h-5 w-5 text-primary" /> },
        { name: 'Spring Data JPA', icon: <Cable className="h-5 w-5 text-primary" /> },
        { name: 'Hibernate ORM', icon: <Layers className="h-5 w-5 text-primary" /> },
        { name: 'Redis Caching', icon: <Flame className="h-5 w-5 text-primary" /> },
        { name: 'PostgreSQL', icon: <Database className="h-5 w-5 text-primary" /> },
        { name: 'MongoDB', icon: <Database className="h-5 w-5 text-primary" /> }
      ]
    },
    {
      name: 'DevOps & Tooling',
      description: 'Streamlining builds, containerization & CI/CD workflows',
      icon: <GitBranch className="h-6 w-6 text-primary" />,
      skills: [
        { name: 'Docker', icon: <Container className="h-5 w-5 text-primary" /> },
        { name: 'Git & GitHub', icon: <FolderGit2 className="h-5 w-5 text-primary" /> },
        { name: 'Maven & Gradle', icon: <Layers className="h-5 w-5 text-primary" /> },
        { name: 'Postman & JMeter', icon: <Zap className="h-5 w-5 text-primary" /> },
        { name: 'AWS (EC2, S3)', icon: <Server className="h-5 w-5 text-primary" /> },
        { name: 'CI/CD Pipelines', icon: <Rocket className="h-5 w-5 text-primary" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-8 md:py-12">
      {/* Centered Section Header with CodeXml Icon */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center flex items-center justify-center gap-2">
        <CodeXml className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
        Skills & Technologies
      </h2>

      <div className="space-y-6 sm:space-y-8">
        {/* 2x2 Grid of Skill Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border bg-card text-card-foreground shadow-sm h-full overflow-hidden hover:shadow-md transition-all duration-300"
            >
              <div className="p-5 sm:p-6 space-y-4 sm:space-y-6">
                {/* Category Header */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 bg-muted rounded-xl">
                    {category.icon}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-lg sm:text-xl font-bold">{category.name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* 2-Column Skills List */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-lg bg-muted/60 hover:bg-muted transition-colors"
                    >
                      <div className="p-1.5 sm:p-2 bg-background rounded-lg shadow-sm flex-shrink-0">
                        {skill.icon}
                      </div>
                      <span className="font-medium text-xs sm:text-sm text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Expertise Bottom Banner */}
        <div className="bg-muted/70 rounded-2xl p-6 border">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-foreground">
              <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h3 className="text-lg sm:text-xl font-bold">Technical Expertise</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary font-mono">16+</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary font-mono">1+</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary font-mono">100+</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">REST Endpoints</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary font-mono">300+</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">DSA Problems</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

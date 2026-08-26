import React from 'react';
import { Award, GraduationCap, Calendar } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const CertificationsSection: React.FC = () => {
  const certifications = [
    {
      title: 'B.Tech in Computer Science & Engineering',
      issuer: PROFILE.education.institution,
      period: 'Nov 2021 – Sept 2025',
      grade: 'CGPA: 7.9 / 10',
      description: 'Specialized in Computer Systems, Object-Oriented Software Design, Distributed Systems, Relational Databases, and Algorithms.',
      isDegree: true
    },
    {
      title: 'Java Enterprise & Spring Boot Microservices',
      issuer: 'Emerald Engineering Training & Industry Standards',
      period: '2025',
      grade: 'Production Verified',
      description: 'Hands-on architectural certification covering Spring Security stateless JWT, RabbitMQ AMQP event messaging, JPA specifications, and transaction isolation.',
      isDegree: false
    },
    {
      title: 'Algorithmic Problem Solving & Data Structures',
      issuer: 'LeetCode & GeeksforGeeks',
      period: 'Continuous (300+ Problems)',
      grade: 'Top Percentile',
      description: 'Deep mastery in dynamic programming, graph traversal, trees, sliding window, binary search, and high-efficiency algorithmic complexities.',
      isDegree: false
    }
  ];

  return (
    <section id="certificates" className="py-8 md:py-12">
      {/* Centered Section Header with Award Icon */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center flex items-center justify-center gap-2">
        <Award className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
        Certifications & Education
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {certifications.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                  {item.isDegree ? (
                    <GraduationCap className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-muted text-muted-foreground">
                  {item.grade}
                </span>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-primary mt-1">
                  {item.issuer}
                </p>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>{item.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

import { Users, Wrench, Code, Briefcase } from 'lucide-react';

export default function Team() {
  const departments = [
    {
      icon: Code,
      name: 'Programming',
      description: 'Our software engineers develop autonomous systems and control algorithms',
      members: '12 members',
    },
    {
      icon: Wrench,
      name: 'Mechanical',
      description: 'Designing and building robust mechanical systems for competition',
      members: '15 members',
    },
    {
      icon: Users,
      name: 'Strategy',
      description: 'Planning competition strategies and analyzing team performance',
      members: '8 members',
    },
    {
      icon: Briefcase,
      name: 'Business',
      description: 'Managing sponsorships, outreach, and team operations',
      members: '10 members',
    },
  ];

  const leaders = [
    {
      name: 'Sarah Johnson',
      role: 'Team Captain',
      bio: 'Leading the team to excellence with 4 years of robotics experience',
    },
    {
      name: 'Michael Chen',
      role: 'Technical Lead',
      bio: 'Overseeing all technical aspects of robot development',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Business Director',
      bio: 'Managing partnerships and ensuring financial sustainability',
    },
    {
      name: 'David Park',
      role: 'Head Mentor',
      bio: 'Guiding students with 10+ years of engineering experience',
    },
  ];

  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Team
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            A diverse group of passionate students, mentors, and supporters working together to achieve excellence in robotics
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Our Departments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-[#0fa2cd] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <dept.icon className="text-white" size={28} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#102547] mb-2">
                      {dept.name}
                    </h3>
                    <p className="text-[#686767] mb-3 leading-relaxed">
                      {dept.description}
                    </p>
                    <p className="text-[#0fa2cd] font-semibold">
                      {dept.members}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-24 h-24 bg-[#0fa2cd] rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="text-white" size={40} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {leader.name}
                </h3>
                <p className="text-[#0fa2cd] font-semibold mb-3">
                  {leader.role}
                </p>
                <p className="text-[#b3b2b2] text-sm leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-[#102547] mb-6">
            Join Our Team
          </h2>
          <p className="text-xl text-[#686767] mb-8 leading-relaxed">
            We're always looking for passionate students and mentors to join our robotics family. No experience required – just bring your enthusiasm!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg">
              Student Application
            </button>
            <button className="px-8 py-4 bg-[#102547] text-white rounded-lg font-semibold hover:bg-[#102547]/90 transition-all duration-300 hover:scale-105 shadow-lg">
              Mentor Application
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Target, Heart, Lightbulb, Award } from 'lucide-react';

export default function About() {
  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Who We Are
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            More than just a robotics team – we're a community dedicated to inspiring innovation and building future leaders
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#102547] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[#686767] text-lg leading-relaxed">
                <p>
                  Founded in 2018, our robotics team began with a simple vision: to provide students with hands-on experience in science, technology, engineering, and mathematics through competitive robotics.
                </p>
                <p>
                  What started as a small group of 10 passionate students has grown into a thriving community of over 50 members, mentors, and supporters. We've competed in numerous regional and national competitions, earning recognition for both our technical achievements and community impact.
                </p>
                <p>
                  Today, we're not just building robots – we're building character, skills, and lifelong friendships. Our team members go on to pursue careers in engineering, computer science, and technology, carrying with them the lessons learned and bonds formed here.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#0fa2cd] to-[#102547] flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <div className="text-6xl font-bold mb-4">2018</div>
                  <div className="text-2xl">Founded</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: 'Mission Driven',
                description: 'We empower students to discover and develop their potential through hands-on STEM education and competitive robotics.',
              },
              {
                icon: Heart,
                title: 'Community Focused',
                description: 'We believe in giving back, inspiring younger students, and building strong partnerships with local organizations.',
              },
              {
                icon: Lightbulb,
                title: 'Innovation First',
                description: 'We encourage creative problem-solving, embrace failure as learning, and constantly push the boundaries of what is possible.',
              },
              {
                icon: Award,
                title: 'Excellence Always',
                description: 'We strive for excellence in everything we do, from robot design to team culture to community outreach.',
              },
            ].map((value, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-[#0fa2cd] rounded-xl flex items-center justify-center">
                      <value.icon className="text-white" size={28} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {value.title}
                    </h3>
                    <p className="text-[#b3b2b2] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Our Achievements
          </h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            {[
              {
                year: '2024',
                title: 'Regional Championship Winners',
                description: 'First place finish at the State Robotics Competition',
              },
              {
                year: '2023',
                title: 'Innovation Award',
                description: 'Recognized for outstanding robot design and creativity',
              },
              {
                year: '2022',
                title: 'Community Impact Award',
                description: 'Honored for extensive STEM outreach programs',
              },
              {
                year: '2021',
                title: 'National Qualifiers',
                description: 'Competed at the National Robotics Championship',
              },
            ].map((achievement, index) => (
              <div
                key={index}
                className="group flex items-start space-x-6 p-6 rounded-2xl bg-gradient-to-r from-[#b3b2b2]/10 to-transparent hover:from-[#0fa2cd]/10 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#0fa2cd] rounded-xl flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform duration-300">
                    {achievement.year}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#102547] mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-[#686767] text-lg leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

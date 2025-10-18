import { Cpu, Trophy, Users, Rocket } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#102547] via-[#102547] to-[#0fa2cd]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#0fa2cd] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#0fa2cd] rounded-full blur-3xl"></div>
        </div>

        <div className="relative text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Building Tomorrow's
            <span className="block text-[#0fa2cd]">Innovators Today</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#b3b2b2] mb-8 leading-relaxed">
            Where passion meets precision in competitive robotics
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('team')}
              className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Meet Our Team
            </button>
            <button
              onClick={() => onNavigate('sponsor')}
              className="px-8 py-4 bg-white text-[#102547] rounded-lg font-semibold hover:bg-[#b3b2b2] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Become a Sponsor
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Cpu,
                title: 'Innovation',
                description: 'Pushing boundaries with cutting-edge technology',
              },
              {
                icon: Trophy,
                title: 'Excellence',
                description: 'Competing at the highest levels worldwide',
              },
              {
                icon: Users,
                title: 'Teamwork',
                description: 'Collaboration drives our success',
              },
              {
                icon: Rocket,
                title: 'Future Ready',
                description: 'Preparing students for tomorrow',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-[#b3b2b2]/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0fa2cd] rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#102547] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#686767] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-[#b3b2b2]">
              Numbers that showcase our dedication
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Team Members' },
              { number: '15+', label: 'Competitions Won' },
              { number: '100+', label: 'Projects Completed' },
              { number: '20+', label: 'Community Partners' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#0fa2cd] mb-2">
                  {stat.number}
                </div>
                <div className="text-[#b3b2b2] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#102547] mb-6">
            Ready to Join the Journey?
          </h2>
          <p className="text-xl text-[#686767] mb-8 leading-relaxed">
            Whether you're a student, mentor, or sponsor, there's a place for you in our team
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Learn More About Us
          </button>
        </div>
      </section>
    </div>
  );
}

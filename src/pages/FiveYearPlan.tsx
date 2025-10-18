import { Calendar, TrendingUp, Users, Globe } from 'lucide-react';

export default function FiveYearPlan() {
  const milestones = [
    {
      year: 'Year 1',
      period: '2025',
      goals: [
        'Expand team to 75 members',
        'Qualify for National Championship',
        'Launch mentorship program for 3 local schools',
        'Secure $50,000 in sponsorships',
      ],
      focus: 'Foundation & Growth',
    },
    {
      year: 'Year 2',
      period: '2026',
      goals: [
        'Establish dedicated robotics workshop space',
        'Compete in international competition',
        'Start STEM summer camp program',
        'Develop alumni network',
      ],
      focus: 'Infrastructure & Reach',
    },
    {
      year: 'Year 3',
      period: '2027',
      goals: [
        'Launch second competitive team',
        'Reach 1,000 students through outreach',
        'Win regional championship',
        'Build strategic industry partnerships',
      ],
      focus: 'Scale & Impact',
    },
    {
      year: 'Year 4',
      period: '2028',
      goals: [
        'Establish robotics curriculum for schools',
        'Host regional competition event',
        'Create scholarship fund for members',
        'Expand to three competitive teams',
      ],
      focus: 'Leadership & Sustainability',
    },
    {
      year: 'Year 5',
      period: '2029',
      goals: [
        'Become top 10 team nationally',
        'Serve 2,000+ students annually',
        'Open community innovation lab',
        'Achieve full financial sustainability',
      ],
      focus: 'Excellence & Legacy',
    },
  ];

  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            5-Year Strategic Plan
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            Our roadmap to becoming a premier robotics program that transforms lives and communities
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              {
                icon: TrendingUp,
                title: 'Competitive Excellence',
                description: 'Top 10 national ranking by 2029',
              },
              {
                icon: Users,
                title: 'Community Impact',
                description: '2,000+ students served annually',
              },
              {
                icon: Globe,
                title: 'Global Recognition',
                description: 'International competition participation',
              },
              {
                icon: Calendar,
                title: 'Long-term Sustainability',
                description: 'Self-sufficient operations',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-[#0fa2cd] rounded-xl mb-4">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-[#102547] mb-2">
                  {item.title}
                </h3>
                <p className="text-[#686767] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative">
                {index !== milestones.length - 1 && (
                  <div className="hidden lg:block absolute left-8 top-24 w-1 h-full bg-gradient-to-b from-[#0fa2cd] to-[#0fa2cd]/20"></div>
                )}
                <div className="group p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-16 h-16 bg-[#0fa2cd] rounded-xl flex flex-col items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-semibold">
                            {milestone.year}
                          </span>
                          <span className="text-sm font-bold">
                            {milestone.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-[#102547]">
                          {milestone.year}: {milestone.focus}
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {milestone.goals.map((goal, goalIndex) => (
                          <li
                            key={goalIndex}
                            className="flex items-start space-x-3"
                          >
                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0fa2cd]/20 flex items-center justify-center mt-0.5">
                              <div className="w-2 h-2 rounded-full bg-[#0fa2cd]"></div>
                            </div>
                            <span className="text-[#686767] text-lg leading-relaxed">
                              {goal}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Help Us Achieve Our Vision
          </h2>
          <p className="text-xl text-[#b3b2b2] mb-8 leading-relaxed">
            Your support as a sponsor or partner can help us reach these ambitious goals and impact thousands of students
          </p>
          <button className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg">
            Partner With Us
          </button>
        </div>
      </section>
    </div>
  );
}

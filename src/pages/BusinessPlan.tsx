import { DollarSign, Target, PieChart, BarChart3 } from 'lucide-react';

export default function BusinessPlan() {
  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Business Plan
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            Strategic financial planning ensuring sustainable growth and long-term success
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Financial Overview
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#0fa2cd] rounded-xl flex items-center justify-center">
                  <DollarSign className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-[#102547]">
                  Annual Budget
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Competition & Registration
                  </span>
                  <span className="text-[#102547] font-bold">$15,000</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Robot Materials & Parts
                  </span>
                  <span className="text-[#102547] font-bold">$20,000</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Travel & Accommodation
                  </span>
                  <span className="text-[#102547] font-bold">$10,000</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Tools & Equipment
                  </span>
                  <span className="text-[#102547] font-bold">$8,000</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Outreach & Marketing
                  </span>
                  <span className="text-[#102547] font-bold">$5,000</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#b3b2b2]/20">
                  <span className="text-[#686767] font-medium">
                    Operations & Misc
                  </span>
                  <span className="text-[#102547] font-bold">$7,000</span>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <span className="text-[#102547] font-bold text-xl">
                    Total Annual Budget
                  </span>
                  <span className="text-[#0fa2cd] font-bold text-2xl">
                    $65,000
                  </span>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#0fa2cd] rounded-xl flex items-center justify-center">
                  <PieChart className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-[#102547]">
                  Revenue Sources
                </h3>
              </div>
              <div className="space-y-6">
                {[
                  { source: 'Corporate Sponsorships', amount: '$35,000', percentage: '54%' },
                  { source: 'Grants & Awards', amount: '$15,000', percentage: '23%' },
                  { source: 'Fundraising Events', amount: '$10,000', percentage: '15%' },
                  { source: 'Individual Donations', amount: '$5,000', percentage: '8%' },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#686767] font-medium">
                        {item.source}
                      </span>
                      <span className="text-[#102547] font-bold">
                        {item.amount}
                      </span>
                    </div>
                    <div className="w-full bg-[#b3b2b2]/20 rounded-full h-3">
                      <div
                        className="bg-[#0fa2cd] h-3 rounded-full transition-all duration-500"
                        style={{ width: item.percentage }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Strategic Priorities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Financial Sustainability',
                points: [
                  'Diversify revenue streams',
                  'Build endowment fund',
                  'Reduce dependency on single sources',
                  'Maintain 6-month operating reserve',
                ],
              },
              {
                icon: BarChart3,
                title: 'Growth Strategy',
                points: [
                  'Increase sponsorship by 20% annually',
                  'Launch recurring donor program',
                  'Expand grant applications',
                  'Develop merchandise line',
                ],
              },
              {
                icon: PieChart,
                title: 'Resource Allocation',
                points: [
                  '40% technical development',
                  '30% competitions & travel',
                  '20% community outreach',
                  '10% operations & admin',
                ],
              },
            ].map((priority, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#0fa2cd] rounded-xl flex items-center justify-center mb-4">
                  <priority.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {priority.title}
                </h3>
                <ul className="space-y-3">
                  {priority.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex items-start space-x-2"
                    >
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0fa2cd]/20 flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-[#0fa2cd]"></div>
                      </div>
                      <span className="text-[#b3b2b2]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Investment Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                tier: 'Bronze Sponsor',
                investment: '$1,000 - $4,999',
                benefits: [
                  'Logo on team website',
                  'Social media recognition',
                  'Thank you in newsletter',
                ],
              },
              {
                tier: 'Silver Sponsor',
                investment: '$5,000 - $9,999',
                benefits: [
                  'All Bronze benefits',
                  'Logo on robot & banner',
                  'Team presentation at your site',
                  'Quarterly impact reports',
                ],
              },
              {
                tier: 'Gold Sponsor',
                investment: '$10,000 - $24,999',
                benefits: [
                  'All Silver benefits',
                  'Naming rights opportunity',
                  'VIP competition seating',
                  'Custom collaboration projects',
                ],
              },
              {
                tier: 'Platinum Sponsor',
                investment: '$25,000+',
                benefits: [
                  'All Gold benefits',
                  'Board advisory position',
                  'Exclusive partnership events',
                  'Co-branding opportunities',
                ],
              },
              {
                tier: 'In-Kind Support',
                investment: 'Materials & Services',
                benefits: [
                  'Recognition for contributions',
                  'Tax deduction benefits',
                  'Direct impact on students',
                ],
              },
              {
                tier: 'Grant Funding',
                investment: 'Project-Specific',
                benefits: [
                  'Detailed project reports',
                  'Measurable outcomes',
                  'Community impact metrics',
                ],
              },
            ].map((tier, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <h3 className="text-2xl font-bold text-[#102547] mb-2">
                  {tier.tier}
                </h3>
                <p className="text-[#0fa2cd] font-bold text-lg mb-6">
                  {tier.investment}
                </p>
                <ul className="space-y-3">
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li
                      key={benefitIndex}
                      className="flex items-start space-x-2"
                    >
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0fa2cd]/20 flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-[#0fa2cd]"></div>
                      </div>
                      <span className="text-[#686767]">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Partner With Us Today
          </h2>
          <p className="text-xl text-[#b3b2b2] mb-8 leading-relaxed">
            Your investment creates lasting impact on students and our community. Let's discuss how we can work together.
          </p>
          <button className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg">
            Schedule a Meeting
          </button>
        </div>
      </section>
    </div>
  );
}

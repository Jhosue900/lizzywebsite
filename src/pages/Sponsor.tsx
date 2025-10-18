import { Heart, Handshake, TrendingUp, Users } from 'lucide-react';

export default function Sponsor() {
  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Become a Sponsor
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            Partner with us to empower the next generation of innovators and make a lasting impact in our community
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Why Sponsor Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Heart,
                title: 'Community Impact',
                description: 'Directly support STEM education and inspire young minds in your community. Your sponsorship helps students discover their potential and pursue careers in technology.',
              },
              {
                icon: TrendingUp,
                title: 'Brand Visibility',
                description: 'Gain exposure through our competitions, events, social media, and community outreach. Your brand will be seen by thousands of students, families, and industry professionals.',
              },
              {
                icon: Users,
                title: 'Talent Pipeline',
                description: 'Connect with motivated, skilled students who could be your future employees. Many of our alumni pursue careers in engineering and technology.',
              },
              {
                icon: Handshake,
                title: 'Corporate Responsibility',
                description: 'Demonstrate your commitment to education and community development. Sponsorship is tax-deductible and strengthens your corporate social responsibility profile.',
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-[#0fa2cd] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className="text-white" size={28} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#102547] mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-[#686767] leading-relaxed">
                      {benefit.description}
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
            Sponsorship Levels
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {[
              {
                tier: 'Bronze',
                amount: '$1,000 - $4,999',
                color: 'from-[#CD7F32]/20 to-[#CD7F32]/5',
                benefits: [
                  'Logo on team website',
                  'Social media recognition',
                  'Thank you in newsletter',
                  'Invitation to showcase event',
                ],
              },
              {
                tier: 'Silver',
                amount: '$5,000 - $9,999',
                color: 'from-[#C0C0C0]/20 to-[#C0C0C0]/5',
                benefits: [
                  'All Bronze benefits',
                  'Logo on robot & banner',
                  'Team presentation',
                  'Quarterly reports',
                  'Competition tickets',
                ],
              },
              {
                tier: 'Gold',
                amount: '$10,000 - $24,999',
                color: 'from-[#FFD700]/20 to-[#FFD700]/5',
                benefits: [
                  'All Silver benefits',
                  'Prominent logo placement',
                  'Naming rights opportunity',
                  'VIP competition seating',
                  'Custom projects',
                ],
              },
              {
                tier: 'Platinum',
                amount: '$25,000+',
                color: 'from-[#0fa2cd]/30 to-[#0fa2cd]/10',
                benefits: [
                  'All Gold benefits',
                  'Board advisory position',
                  'Exclusive events',
                  'Co-branding opportunities',
                  'Strategic partnership',
                ],
              },
            ].map((level, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl bg-gradient-to-br ${level.color} backdrop-blur-sm border border-white/20 hover:border-[#0fa2cd] transition-all duration-300 hover:-translate-y-2`}
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {level.tier}
                </h3>
                <p className="text-[#0fa2cd] font-bold text-xl mb-6">
                  {level.amount}
                </p>
                <ul className="space-y-3">
                  {level.benefits.map((benefit, benefitIndex) => (
                    <li
                      key={benefitIndex}
                      className="flex items-start space-x-2"
                    >
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0fa2cd]/30 flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-[#0fa2cd]"></div>
                      </div>
                      <span className="text-[#b3b2b2] text-sm">{benefit}</span>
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
            Other Ways to Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'In-Kind Donations',
                description: 'Donate materials, tools, or services that our team needs. From robot parts to workspace equipment, every contribution helps.',
                items: [
                  'Robot components',
                  'Tools & equipment',
                  'Office supplies',
                  'Professional services',
                ],
              },
              {
                title: 'Mentorship',
                description: 'Share your expertise by mentoring our students. Engineers, designers, and business professionals all have valuable knowledge to offer.',
                items: [
                  'Technical guidance',
                  'Career advice',
                  'Workshop facilitation',
                  'Guest speaking',
                ],
              },
              {
                title: 'Facility Support',
                description: 'Help us with workspace needs, transportation, or access to specialized equipment and facilities.',
                items: [
                  'Workspace access',
                  'Transportation',
                  'Equipment use',
                  'Event hosting',
                ],
              },
            ].map((option, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-[#102547] mb-4">
                  {option.title}
                </h3>
                <p className="text-[#686767] mb-6 leading-relaxed">
                  {option.description}
                </p>
                <ul className="space-y-2">
                  {option.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-center space-x-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0fa2cd]"></div>
                      <span className="text-[#686767] text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6 text-center">
            Start Your Partnership Today
          </h2>
          <p className="text-xl text-[#b3b2b2] mb-12 text-center leading-relaxed">
            Fill out the form below and our team will contact you within 24 hours to discuss partnership opportunities
          </p>
          <div className="bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20 rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-[#b3b2b2] focus:outline-none focus:border-[#0fa2cd] transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-[#b3b2b2] focus:outline-none focus:border-[#0fa2cd] transition-colors"
                    placeholder="Company name"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-[#b3b2b2] focus:outline-none focus:border-[#0fa2cd] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-[#b3b2b2] focus:outline-none focus:border-[#0fa2cd] transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">
                  Interest Level
                </label>
                <select className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[#0fa2cd] transition-colors">
                  <option value="">Select sponsorship level</option>
                  <option value="bronze">Bronze ($1,000 - $4,999)</option>
                  <option value="silver">Silver ($5,000 - $9,999)</option>
                  <option value="gold">Gold ($10,000 - $24,999)</option>
                  <option value="platinum">Platinum ($25,000+)</option>
                  <option value="inkind">In-Kind Donation</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-[#b3b2b2] focus:outline-none focus:border-[#0fa2cd] transition-colors"
                  placeholder="Tell us about your interest in supporting our team..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-[1.02] shadow-lg"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-[#102547] mb-6">
            Questions About Sponsorship?
          </h2>
          <p className="text-xl text-[#686767] mb-8 leading-relaxed">
            Our team is happy to discuss custom partnership opportunities that align with your goals and budget
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sponsors@roboticsteam.com"
              className="px-8 py-4 bg-[#102547] text-white rounded-lg font-semibold hover:bg-[#102547]/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Email Us
            </a>
            <a
              href="tel:+15551234567"
              className="px-8 py-4 bg-white text-[#102547] border-2 border-[#102547] rounded-lg font-semibold hover:bg-[#102547] hover:text-white transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

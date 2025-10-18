import { Image, Video, Newspaper, Award } from 'lucide-react';

export default function Media() {
  const pressReleases = [
    {
      date: 'March 2024',
      title: 'Team Wins Regional Championship',
      excerpt: 'Our robotics team secured first place at the regional competition, advancing to nationals.',
    },
    {
      date: 'January 2024',
      title: 'New STEM Outreach Program Launch',
      excerpt: 'Announcing our expanded community program serving 500+ local students.',
    },
    {
      date: 'November 2023',
      title: 'Partnership with Tech Giant',
      excerpt: 'Proud to announce a major sponsorship partnership supporting our mission.',
    },
  ];

  const mediaAppearances = [
    {
      outlet: 'Local News Channel 7',
      title: 'Feature Story: Building Future Engineers',
      date: 'February 2024',
    },
    {
      outlet: 'Tech Education Magazine',
      title: 'Article: How Robotics Changes Lives',
      date: 'December 2023',
    },
    {
      outlet: 'Community Radio',
      title: 'Interview with Team Leaders',
      date: 'October 2023',
    },
  ];

  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Media & Gallery
          </h1>
          <p className="text-xl text-[#b3b2b2] max-w-3xl mx-auto leading-relaxed">
            Capturing our journey, achievements, and the incredible moments that define our team
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Photo Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#102547] to-[#0fa2cd] cursor-pointer hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Image size={48} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm opacity-50">Competition {item}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold">View Photo</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#102547] to-[#102547]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Season Highlights 2024', duration: '5:30' },
              { title: 'Robot Reveal', duration: '3:45' },
              { title: 'Championship Match', duration: '4:20' },
              { title: 'Behind the Scenes', duration: '6:15' },
            ].map((video, index) => (
              <div
                key={index}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-black/30 backdrop-blur-sm border border-[#0fa2cd]/20 cursor-pointer hover:border-[#0fa2cd] transition-all duration-300"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-[#0fa2cd] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Video className="text-white" size={40} />
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {video.title}
                  </p>
                  <p className="text-[#b3b2b2] text-sm">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#102547] mb-12 text-center">
            Press Releases
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {pressReleases.map((release, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-white to-[#b3b2b2]/10 border border-[#b3b2b2]/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#0fa2cd] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Newspaper className="text-white" size={24} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#0fa2cd] font-semibold text-sm mb-2">
                      {release.date}
                    </p>
                    <h3 className="text-2xl font-bold text-[#102547] mb-3">
                      {release.title}
                    </h3>
                    <p className="text-[#686767] leading-relaxed">
                      {release.excerpt}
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
            Media Appearances
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {mediaAppearances.map((appearance, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#0fa2cd]/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#0fa2cd] rounded-lg flex items-center justify-center">
                      <Award className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {appearance.title}
                      </h3>
                      <p className="text-[#b3b2b2] text-sm">
                        {appearance.outlet}
                      </p>
                    </div>
                  </div>
                  <span className="text-[#0fa2cd] font-semibold text-sm">
                    {appearance.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-[#102547] mb-6">
            Media Inquiries
          </h2>
          <p className="text-xl text-[#686767] mb-8 leading-relaxed">
            For press inquiries, interview requests, or high-resolution media assets, please contact our media team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[#0fa2cd] text-white rounded-lg font-semibold hover:bg-[#0fa2cd]/90 transition-all duration-300 hover:scale-105 shadow-lg">
              Contact Media Team
            </button>
            <button className="px-8 py-4 bg-[#102547] text-white rounded-lg font-semibold hover:bg-[#102547]/90 transition-all duration-300 hover:scale-105 shadow-lg">
              Download Press Kit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

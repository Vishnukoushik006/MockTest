export default function MockTestLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wide">
          Mock<span className="text-blue-500">Ace</span>
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#tests" className="hover:text-white transition">Mock Tests</a>
          <a href="#reviews" className="hover:text-white transition">Reviews</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl font-medium">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center px-8 lg:px-20 py-20">
        <div>
          <p className="text-blue-500 uppercase tracking-[0.3em] text-sm mb-4">
            Crack Exams Smarter
          </p>

          <h2 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Practice.
            <br />
            Analyze.
            <br />
            Improve.
          </h2>

          <p className="text-gray-400 text-lg leading-8 max-w-xl mb-8">
            Prepare for competitive exams with AI-powered mock tests,
            detailed analytics, real exam simulations, and personalized
            performance tracking.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 transition px-7 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-blue-600/20">
              Start Free Test
            </button>

            <button className="border border-white/20 hover:bg-white/10 transition px-7 py-4 rounded-2xl text-lg font-semibold">
              Explore Features
            </button>
          </div>

          <div className="flex gap-10 mt-12">
            <div>
              <h3 className="text-3xl font-bold">10K+</h3>
              <p className="text-gray-400">Students</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-gray-400">Mock Tests</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">95%</h3>
              <p className="text-gray-400">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-blue-600 blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gray-400">Upcoming Test</p>
                <h3 className="text-2xl font-bold mt-1">JEE Mock Test 12</h3>
              </div>

              <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                Live
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-black/40 p-5 rounded-2xl border border-white/10">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Mathematics</span>
                  <span>92%</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[92%] bg-blue-500 rounded-full"></div>
                </div>
              </div>

              <div className="bg-black/40 p-5 rounded-2xl border border-white/10">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Physics</span>
                  <span>81%</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[81%] bg-purple-500 rounded-full"></div>
                </div>
              </div>

              <div className="bg-black/40 p-5 rounded-2xl border border-white/10">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Chemistry</span>
                  <span>88%</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] bg-pink-500 rounded-full"></div>
                </div>
              </div>
            </div>

            <button className="mt-8 w-full bg-white text-black hover:bg-gray-200 transition py-4 rounded-2xl font-bold text-lg">
              Attempt Mock Test
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 lg:px-20 py-20 bg-white/[0.02]">
        <div className="text-center mb-16">
          <p className="text-blue-500 uppercase tracking-[0.3em] text-sm mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold">
            Everything You Need To Ace Exams
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Real Exam Experience",
              desc: "Timed tests with real exam patterns and difficulty.",
            },
            {
              title: "AI Analytics",
              desc: "Track strengths, weaknesses, and progress instantly.",
            },
            {
              title: "Leaderboards",
              desc: "Compete with thousands of students nationwide.",
            },
            {
              title: "Instant Solutions",
              desc: "Detailed explanations and shortcut methods.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 p-7 rounded-3xl hover:scale-105 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 flex items-center justify-center text-2xl mb-5">
                ⚡
              </div>

              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 lg:px-20 py-24 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 rounded-[40px] p-12">
          <h2 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Ready To Boost Your Rank?
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-10 max-w-2xl mx-auto">
            Join thousands of students preparing smarter with powerful mock
            tests, real-time analytics, and performance insights.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-10 py-5 rounded-2xl text-xl font-semibold shadow-lg shadow-blue-500/20">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 lg:px-20 py-8 flex flex-col md:flex-row justify-between gap-4 text-gray-400 text-sm">
        <p>© 2026 MockAce. All rights reserved.</p>

        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Support</a>
        </div>
      </footer>
    </div>
  );
}

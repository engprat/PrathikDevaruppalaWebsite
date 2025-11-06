import { Brain, Cloud, Code, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a Computer Science student at the{' '}
              <span className="text-cyan-400 font-semibold">University of Georgia</span> with a
              deep passion for pushing the boundaries of technology through advanced AI/ML/DL
              engineering, research, and innovation.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              My journey is driven by two complementary forces: the power of{' '}
              <span className="text-cyan-400 font-semibold">artificial intelligence</span> and the
              scalability of <span className="text-blue-400 font-semibold">cloud computing</span>.
              I believe the intersection of these domains is where the most transformative solutions
              are built.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Currently, I'm building strong fundamentals through{' '}
              <span className="text-cyan-400 font-semibold">software engineering</span> and{' '}
              <span className="text-blue-400 font-semibold">full-stack development</span>, with a
              strategic focus on DevOps where high-powered automation meets advanced cloud
              solutions.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              My ultimate goal is to leverage all these skills to enter a space where I can make a{' '}
              <span className="text-cyan-400 font-semibold">scalable impact</span> on the world.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:scale-105">
              <Brain className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-xl font-semibold text-white mb-2">AI/ML/DL</h3>
              <p className="text-slate-400 text-sm">
                Research, engineering, and implementation of advanced machine learning systems
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-blue-400 transition-all hover:scale-105">
              <Cloud className="text-blue-400 mb-4" size={40} />
              <h3 className="text-xl font-semibold text-white mb-2">Cloud Computing</h3>
              <p className="text-slate-400 text-sm">
                Scalable architecture and infrastructure on AWS, GCP, and Azure
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:scale-105">
              <Code className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-xl font-semibold text-white mb-2">Full Stack Dev</h3>
              <p className="text-slate-400 text-sm">
                Building robust applications with modern frameworks and best practices
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-blue-400 transition-all hover:scale-105">
              <Sparkles className="text-blue-400 mb-4" size={40} />
              <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
              <p className="text-slate-400 text-sm">
                Creating solutions that make a meaningful, scalable impact
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

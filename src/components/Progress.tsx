import { CheckCircle2, Circle, Target } from 'lucide-react';

const roadmap = [
  {
    phase: 'Foundation',
    status: 'completed',
    title: 'Academic Excellence',
    description: 'Building strong fundamentals in Computer Science, Data Structures, and Systems Programming',
    period: '2023-2027',
  },
  {
    phase: 'Current',
    status: 'in-progress',
    title: 'Software Engineering & Full Stack Development',
    description: 'Gaining hands-on experience with production systems, building full-stack applications, and mastering modern development practices',
    period: '2025-Present',
  },
  {
    phase: 'Growth',
    status: 'in-progress',
    title: 'DevOps & Cloud Architecture',
    description: 'Bridging AI/ML expertise with cloud infrastructure, implementing scalable automation, and deploying intelligent systems at scale',
    period: 'Current Focus',
  },
  {
    phase: 'Specialization',
    status: 'upcoming',
    title: 'Advanced AI/ML Engineering',
    description: 'Deep diving into machine learning research, implementing cutting-edge models, and contributing to AI innovation',
    period: 'Next Phase',
  },
  {
    phase: 'Impact',
    status: 'upcoming',
    title: 'Scalable Solutions & Leadership',
    description: 'Building systems that make a meaningful impact, leading technical initiatives, and driving innovation at the intersection of AI and cloud',
    period: 'Future Goal',
  },
];

const Progress = () => {
  return (
    <section id="progress" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Career Roadmap</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            My strategic path from building fundamentals to creating scalable impact in AI/ML and cloud computing
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-cyan-400 to-slate-600"></div>

          <div className="space-y-8">
            {roadmap.map((item, index) => (
              <div key={index} className="relative pl-16 md:pl-20">
                <div className="absolute left-0 md:left-2 top-0">
                  {item.status === 'completed' ? (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center border-4 border-slate-950">
                      <CheckCircle2 size={24} className="text-white" />
                    </div>
                  ) : item.status === 'in-progress' ? (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center border-4 border-slate-950 animate-pulse">
                      <Target size={24} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border-4 border-slate-950">
                      <Circle size={24} className="text-slate-500" />
                    </div>
                  )}
                </div>

                <div
                  className={`bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border transition-all hover:scale-105 ${
                    item.status === 'completed'
                      ? 'border-green-500/50 hover:border-green-400'
                      : item.status === 'in-progress'
                      ? 'border-cyan-500/50 hover:border-cyan-400'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <div>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          item.status === 'completed'
                            ? 'bg-green-500/20 text-green-400'
                            : item.status === 'in-progress'
                            ? 'bg-cyan-500/20 text-cyan-400'
                            : 'bg-slate-700 text-slate-400'
                        }`}
                      >
                        {item.phase}
                      </span>
                    </div>
                    <span className="text-sm text-slate-500">{item.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                  {item.status === 'in-progress' && (
                    <div className="mt-4">
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full animate-pulse w-3/5"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700">
            <p className="text-slate-300 text-lg mb-2">
              <span className="text-cyan-400 font-bold">Current Position:</span> Building expertise at the intersection of AI/ML and Cloud Computing
            </p>
            <p className="text-slate-400">
              Actively seeking opportunities to accelerate this journey and create meaningful impact
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Progress;

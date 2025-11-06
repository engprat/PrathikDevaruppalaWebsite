import { Code2, Database, Cloud, Cpu, Layers, Wrench } from 'lucide-react';

const expertiseAreas = [
  {
    category: 'Programming Languages',
    icon: Code2,
    color: 'cyan',
    skills: ['Java', 'JavaScript', 'Python', 'Unix/Linux (C/C++)', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'ML & AI Frameworks',
    icon: Cpu,
    color: 'blue',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'LightGBM', 'XGBoost', 'HuggingFace', 'LangChain', 'JAX', 'RLlib'],
  },
  {
    category: 'Web & API Development',
    icon: Layers,
    color: 'cyan',
    skills: ['FastAPI', 'React', 'Node.js', 'Flutter', 'React Native', 'AngularJS'],
  },
  {
    category: 'Databases',
    icon: Database,
    color: 'blue',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Cloud & Infrastructure',
    icon: Cloud,
    color: 'cyan',
    skills: ['AWS (S3, EC2, Lambda, SageMaker)', 'GCP', 'Vertex AI', 'Azure', 'Docker'],
  },
  {
    category: 'DevOps & Tools',
    icon: Wrench,
    color: 'blue',
    skills: ['Apache Spark', 'Apache Airflow', 'MLflow', 'Tableau', 'CI/CD', 'Git'],
  },
];

const Expertise = () => {
  return (
    <section id="expertise" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Expertise</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent, scalable systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br ${
                      area.color === 'cyan'
                        ? 'from-cyan-500/20 to-blue-600/20'
                        : 'from-blue-500/20 to-cyan-600/20'
                    }`}
                  >
                    <Icon
                      size={24}
                      className={area.color === 'cyan' ? 'text-cyan-400' : 'text-blue-400'}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white">{area.category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-slate-700/50 text-slate-300 text-sm rounded-lg hover:bg-slate-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl border border-slate-700">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">Academic Foundation</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-cyan-400 font-semibold mb-2">University of Georgia</h4>
              <p className="text-slate-300 mb-3">BS in Computer Science | Expected May 2027</p>
              <div className="space-y-1 text-sm text-slate-400">
                <p>• Data Structures</p>
                <p>• Software Engineering</p>
                <p>• Systems Programming</p>
                <p>• Probability and Statistics for CS</p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-cyan-400 mb-2">2027</p>
                <p className="text-slate-400">Expected Graduation</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-400 italic">
            Continuously learning and expanding my skillset to stay at the forefront of technology
          </p>
        </div>
      </div>
    </section>
  );
};

export default Expertise;

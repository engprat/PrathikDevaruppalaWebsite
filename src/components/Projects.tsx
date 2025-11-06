import { ExternalLink, Github, LineChart, Radio } from 'lucide-react';

const projects = [
  {
    title: 'Demand Forecasting Model',
    description: 'Advanced ML system for demand forecasting, promo modeling, and scenario simulation using LightGBM and statistical baselines',
    details: [
      'Designed ETL and feature pipelines for automation in Python',
      'Enabled scalable preprocessing of over 2M rows of historical sales data',
      'Delivered Dockerized, CI/CD-ready APIs with KPI-rich exports',
      'Reduced inference latency to under 500ms and supported 10K+ forecast requests/day',
      'Improved forecast accuracy by 18-25% across product tiers',
    ],
    tech: ['Python', 'LightGBM', 'FastAPI', 'Docker', 'Airflow', 'GenAI'],
    icon: LineChart,
    color: 'cyan',
    github: '#',
    live: null,
  },
  {
    title: 'Cisco Transit Simulation App',
    description: 'Real-time IoT transit tracking and management system with seamless hardware integration',
    details: [
      'Developed and integrated front-end UI components for real-time tracking, travel planning, and ticketing',
      'Collaborated with backend engineers for application and systems design',
      'Ensured seamless connectivity with Cisco Meraki MR56, LoRaWAN, and CyberVision',
      'Contributed to algorithm design and microprocessor integrations',
    ],
    tech: ['React', 'IoT', 'Cisco Meraki', 'LoRaWAN', 'CyberVision'],
    icon: Radio,
    color: 'blue',
    github: null,
    live: '#',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Real-world applications showcasing ML engineering, cloud architecture, and full-stack development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:scale-105 overflow-hidden group"
              >
                <div
                  className={`h-2 bg-gradient-to-r ${
                    project.color === 'cyan'
                      ? 'from-cyan-500 to-blue-600'
                      : 'from-blue-500 to-cyan-600'
                  }`}
                ></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-br ${
                        project.color === 'cyan'
                          ? 'from-cyan-500/20 to-blue-600/20'
                          : 'from-blue-500/20 to-cyan-600/20'
                      }`}
                    >
                      <Icon
                        size={32}
                        className={project.color === 'cyan' ? 'text-cyan-400' : 'text-blue-400'}
                      />
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                        >
                          <Github size={20} className="text-slate-300" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                        >
                          <ExternalLink size={20} className="text-slate-300" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>

                  <ul className="space-y-2 mb-6">
                    {project.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-cyan-400 mt-1 flex-shrink-0">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-400 mb-6">Interested in seeing more of my work?</p>
          <a
            href="https://github.com/prathikdevaruppala"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105"
          >
            <Github size={20} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

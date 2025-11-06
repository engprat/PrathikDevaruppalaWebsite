import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'GenAI Development Intern',
    company: 'VDart',
    period: 'May 2025 – Present',
    description: [
      'Developed FastAPI web services for scenario simulation, promotional uplift, and customer-level forecasting with LightGBM machine learning models improving forecast accuracy by 18–25% across product tiers',
      'Built Airflow-based ETL and automated ML pipelines in Python for reproducible training and inference',
      'Created cloud-ready APIs with CI/CD-supported workflows and GenAI capabilities, leveraging Large Language Models to generate automated summaries for customer requirements and analytical use',
    ],
    color: 'cyan',
  },
  {
    role: 'Intern',
    company: 'NE IT Consultancy',
    period: 'Mar 2023 – July 2023',
    description: [
      'Assisted senior engineers with software engineering tasks and requirements by supporting process mapping and functional spec research while gaining experience with software development tools',
      'Configured cloud environments and infrastructure as a quick learner, gaining exposure to CI/CD workflows',
      'Contributed to UI updates and prep using AngularJS and ReactJS, while actively communicating with project leads, gaining experience with QA and Unit testing',
    ],
    color: 'blue',
  },
  {
    role: 'Extern',
    company: 'Cisco Systems, Inc',
    period: 'June 2022 – July 2022',
    description: [
      'Gained exposure to Cisco\'s enterprise IT and industrial IoT manufacturing ecosystems by engaging with cybersecurity, DevOps, AI/ML and networking teams while developing analytical skills and interpersonal communication skills',
      'Explored algorithm design and microprocessor integrations in Cisco IoT apps; contributed to technical labs; gained exposure to scripting and computer architecture via CyberVision and Meraki systems',
    ],
    color: 'cyan',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experience</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                  } ml-8 md:ml-0`}
                >
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:scale-105">
                    <div className="flex items-start justify-between mb-4 flex-col md:flex-row gap-2">
                      <div className={index % 2 === 0 ? 'md:order-2' : ''}>
                        <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                        <p className="text-cyan-400 font-semibold">{exp.company}</p>
                      </div>
                      <div
                        className={`flex items-center gap-2 text-slate-400 text-sm ${
                          index % 2 === 0 ? 'md:order-1' : ''
                        }`}
                      >
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-3 text-slate-300">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-cyan-400 mt-1.5 flex-shrink-0">•</span>
                          <span className="text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${
                      exp.color === 'cyan'
                        ? 'from-cyan-500 to-blue-600'
                        : 'from-blue-500 to-cyan-600'
                    } flex items-center justify-center border-4 border-slate-950`}
                  >
                    <Briefcase size={20} className="text-white" />
                  </div>
                </div>

                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

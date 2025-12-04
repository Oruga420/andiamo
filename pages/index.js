import Head from 'next/head';

const contact = {
  phone: '+1 437 243 3693',
  email: 'alex@seshwithfriends.org',
  linkedin: 'https://www.linkedin.com/in/amorac/',
  website: 'http://www.eloruga.com',
  github: 'https://github.com/Oruga420',
};

const summaryText =
  'AI Solutions Architect with over 5 years of experience bridging the gap between Generative AI and enterprise automation. Proven track record of shipping production-ready systems, having architected over 120 GenAI applications and achieving over $1M in savings through agentic workflows and process automation. Expert in designing scalable architectures using LLMs (OpenAI, Anthropic), GCP, AWS, and Salesforce to drive tangible business outcomes.';

const skills = [
  'Generative AI',
  'LLMs (OpenAI, Anthropic, Gemini)',
  'RAG',
  'Agentic Workflows',
  'MCP Tools',
  'Google Cloud Platform (GCP)',
  'AWS',
  'Vercel',
  'Next.js',
  'Python',
  'Salesforce (Agentforce, Automation)',
  'Zapier',
  'QA Engineering',
  'Agile',
  'Scalable Architecture',
];

const experience = [
  {
    role: 'AI Solutions Architect',
    company: 'Assent',
    location: '',
    period: 'February 2024 - Present',
    bullets: [
      'Architected and deployed a GenAI stack ensuring safe, auditable, and compliant usage of OpenAI, Anthropic, and Gemini models with live RAG and agentic workflows.',
      'Achieved over $1 million in savings and reclaimed 20,000+ man-hours annually by replacing repetitive tasks with custom MCP tools and AI automations.',
      'Drove internal AI adoption from 47% to 97% by implementing governance documentation and user-friendly internal tools.',
      'Developed advanced chatbots with live RAG connections into compliance data, drastically reducing manual data retrieval times.',
    ],
  },
  {
    role: 'AI Solutions Architect',
    company: 'Sesh | Ai Solutions',
    location: '',
    period: 'November 2021 - Present',
    bullets: [
      'Designed the architecture for over 120 GenAI applications and 90+ chatbots for 30 different clients, ensuring all solutions reached productive stages.',
      'Built AI-powered workflows connecting CRMs and operations, helping small businesses remove manual work and reuse proven automation patterns.',
      'Lead a community of 100+ members, providing tutorials and open office hours to teach GenAI implementation and prompt engineering.',
      'Delivered technical talks on AI workflows for organizations like Latinas in Tech and Somos Latinos in Tech Ottawa.',
    ],
  },
  {
    role: 'Salesforce Consultant',
    company: 'Online Business Systems',
    location: '',
    period: 'June 2024 - November 2024',
    bullets: [
      'Led the implementation of Salesforce Agentforce, configuring AI assistants and copilot-style experiences to fit existing client workflows.',
      'Designed end-to-end setups for Marketing Cloud Account Engagement (MCAE), integrating scoring models and automation to align sales and marketing data.',
      'Developed reusable patterns for AI prompts and actions, accelerating client onboarding and reducing configuration time.',
    ],
  },
  {
    role: 'Salesforce Manager',
    company: 'Globalization Partners',
    location: '',
    period: 'November 2018 - November 2023',
    bullets: [
      "Pioneered early GenAI initiatives, building 'GIA', an internal chatbot, and implementing LLM-powered workflows for Jira ticket handling.",
      'Managed a Salesforce org with 1,000+ licenses, ensuring data model integrity and scalable automation across sales and operations.',
      'Transitioned from Administrator to Manager, overseeing the roadmap and integration of AI-assisted development tools to support compliance and governance.',
    ],
  },
];

const education = [
  {
    degree: 'Salesforce Certified AI Associate (Multiple Certifications)',
    school: '',
    detail: '',
  },
  {
    degree: 'Salesforce Certified Administrator (SCA)',
    school: '',
    detail: '',
  },
  {
    degree: 'Engineering in Systems (LISI)',
    school: 'Universidad Marista de MAcrida',
    detail: '2007',
  },
];

const projects = [
  {
    name: 'GenAI Workflow Portfolio',
    description:
      'A collection of over 100 shipped projects demonstrating the integration of LLMs, Vercel, AWS, and GCP to solve real-world operational problems.',
    link: 'https://github.com/Oruga420',
  },
];

export default function Home() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      <Head>
        <title>Alejandro De La Mora | AI Solutions Architect</title>
        <meta name="description" content="AI Solutions Architect - Alejandro De La Mora" />
      </Head>
      <div className="floating-bubbles" aria-hidden="true">
        <div className="bubble" style={{ width: 120, height: 120, left: '6%', top: '12%' }} />
        <div className="bubble" />
        <div className="bubble" />
        <div className="bubble" />
      </div>
      <main>
        <div className="page">
          <header className="header">
            <div className="title-block">
              <h1>Alejandro De La Mora</h1>
              <div className="role">AI Solutions Architect</div>
              <div className="summary-box">{summaryText}</div>
            </div>
            <div className="contact-card">
              <h3>Contact</h3>
              <div className="contact-list">
                <span>{contact.phone}</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={contact.website} target="_blank" rel="noreferrer">
                  Website
                </a>
                <a href={contact.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </header>

          <section className="section">
            <h2>Areas of Expertise</h2>
            <div className="pill-grid">
              {skills.map((skill) => (
                <span className="pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <div className="timeline-doodle" aria-hidden="true" />

          <section className="section">
            <h2>Work Experience</h2>
            <div className="card-grid">
              {experience.map((role) => (
                <div className="card" key={`${role.role}-${role.company}`}>
                  <div className="role">
                    {role.role} | {role.company}
                  </div>
                  <div className="meta">
                    {role.location ? <span>{role.location}</span> : <span aria-hidden="true" />}
                    <span>{role.period}</span>
                  </div>
                  <ul>
                    {role.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Education & Certifications</h2>
            <div className="education-list">
              {education.map((edu) => (
                <div className="edu-card" key={edu.degree}>
                  <div className="degree">{edu.degree}</div>
                  {edu.school && <div className="school">{edu.school}</div>}
                  {edu.detail && <div className="school">{edu.detail}</div>}
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Projects</h2>
            {projects.map((project) => (
              <div className="project-card" key={project.name}>
                <div className="degree">{project.name}</div>
                <p style={{ margin: '6px 0 8px', color: 'var(--text)', lineHeight: 1.5 }}>
                  {project.description}
                </p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            ))}
          </section>
        </div>
      </main>
      <button type="button" className="print-button" onClick={handlePrint}>
        Download as PDF
      </button>
    </>
  );
}

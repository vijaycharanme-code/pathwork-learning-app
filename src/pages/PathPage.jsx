import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const paths = [
  {
    id: 'build-first-product',
    title: 'Build Your First Product',
    level: 'Beginner',
    weeks: '6 weeks',
    icon: '🚀',
    color: '#3FBF64',
    description:
      'A hands-on path for learners who want to turn ideas into polished, launch-ready work. Go from concept to completion.',
    steps: [
      { title: 'Design a simple app flow', detail: 'Map screens, user stories, and core features.' },
      { title: 'Create your first UI', detail: 'Build responsive layouts with HTML, CSS & React.' },
      { title: 'Add interactivity', detail: 'Handle events, forms, and dynamic rendering.' },
      { title: 'Connect to data', detail: 'Fetch APIs and manage application state.' },
      { title: 'Ship a mini project', detail: 'Deploy your finished product to the web.' },
    ],
    courses: ['HTML & CSS Full Course', 'JavaScript Full Course', 'React Full Course'],
    learners: 2847,
    completionRate: 89,
  },
  {
    id: 'ai-automation-studio',
    title: 'AI + Automation Studio',
    level: 'Intermediate',
    weeks: '8 weeks',
    icon: '🤖',
    color: '#F0A83A',
    description:
      'Learn how to combine prompts, workflows, and tools to automate repetitive tasks. Build smarter, not harder.',
    steps: [
      { title: 'Map your workflow', detail: 'Identify bottlenecks and automation opportunities.' },
      { title: 'Learn prompt engineering', detail: 'Craft effective prompts for AI models.' },
      { title: 'Build an AI assistant', detail: 'Integrate APIs and create intelligent pipelines.' },
      { title: 'Automate with scripts', detail: 'Use Python to connect tools and services.' },
      { title: 'Measure and improve results', detail: 'Track metrics and iterate on performance.' },
    ],
    courses: ['Python Full Course', 'JavaScript Full Course', 'SQL Full Course'],
    learners: 1923,
    completionRate: 76,
  },
  {
    id: 'career-ready-creator',
    title: 'Career Ready Creator',
    level: 'Advanced',
    weeks: '10 weeks',
    icon: '💼',
    color: '#E4574A',
    description:
      'Turn your projects into portfolio pieces with clarity, storytelling, and strong delivery. Stand out to employers.',
    steps: [
      { title: 'Audit your current work', detail: 'Evaluate strengths and gaps in your portfolio.' },
      { title: 'Refine your portfolio', detail: 'Redesign and curate your best projects.' },
      { title: 'Create a case study', detail: 'Write compelling narratives around your work.' },
      { title: 'Practice feedback loops', detail: 'Peer review, iterate, and polish your delivery.' },
      { title: 'Prepare for interviews', detail: 'Mock sessions, system design, and storytelling.' },
    ],
    courses: ['Data Structures & Algorithms', 'Java Full Course', 'C++ Full Course'],
    learners: 1241,
    completionRate: 82,
  },
  {
    id: 'full-stack-foundations',
    title: 'Full-Stack Foundations',
    level: 'Intermediate',
    weeks: '12 weeks',
    icon: '🏗️',
    color: '#7C3AED',
    description:
      'Master both frontend and backend development. Build complete applications from database to deployment.',
    steps: [
      { title: 'Frontend fundamentals', detail: 'HTML, CSS, and responsive design patterns.' },
      { title: 'JavaScript mastery', detail: 'DOM, events, async patterns, and ES6+.' },
      { title: 'Backend with Node.js', detail: 'Server-side logic, REST APIs, and middleware.' },
      { title: 'Database design', detail: 'SQL, schema design, and query optimization.' },
      { title: 'Deploy & scale', detail: 'CI/CD pipelines, hosting, and monitoring.' },
    ],
    courses: ['HTML & CSS Full Course', 'JavaScript Full Course', 'SQL Full Course', 'PHP Full Course'],
    learners: 3102,
    completionRate: 71,
  },
];

const stats = [
  { value: '9,100+', label: 'Learners enrolled' },
  { value: '4', label: 'Guided paths' },
  { value: '82%', label: 'Avg. completion' },
  { value: '36', label: 'Weeks of content' },
];

export default function PathPage() {
  const [expandedPath, setExpandedPath] = useState(null);
  const [animatedStats, setAnimatedStats] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedStats(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const togglePath = (id) => {
    setExpandedPath(expandedPath === id ? null : id);
  };

  return (
    <div className="page-enter">
      <div className="wrap">
        {/* ─── Hero ─── */}
        <section className="page-hero" id="paths-hero">
          <div className="eyebrow">Follow a stronger route</div>
          <h1>Choose a path and<br />build momentum</h1>
          <p className="sub">
            These guided paths break big goals into focused milestones you can
            actually finish. Pick one and start building today.
          </p>
        </section>

        {/* ─── Stats Bar ─── */}
        <section className={`path-stats-bar ${animatedStats ? 'visible' : ''}`} id="path-stats">
          {stats.map((stat, i) => (
            <div
              className="path-stat"
              key={stat.label}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="path-stat-value">{stat.value}</span>
              <span className="path-stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* ─── Path Cards ─── */}
        <section className="paths-list" id="paths-list">
          {paths.map((path, idx) => (
            <article
              className={`path-card ${expandedPath === path.id ? 'expanded' : ''}`}
              key={path.id}
              style={{ animationDelay: `${idx * 0.08}s` }}
              id={`path-${path.id}`}
            >
              {/* ─── Card Header ─── */}
              <div className="path-card-header" onClick={() => togglePath(path.id)}>
                <div className="path-card-icon" style={{ background: `${path.color}18`, color: path.color }}>
                  <span>{path.icon}</span>
                </div>
                <div className="path-card-info">
                  <div className="path-card-tags">
                    <span className="path-level-tag" style={{ background: `${path.color}18`, color: path.color }}>
                      {path.level}
                    </span>
                    <span className="path-duration-tag">{path.weeks}</span>
                    <span className="path-learner-count">
                      👥 {path.learners.toLocaleString()} learners
                    </span>
                  </div>
                  <h3>{path.title}</h3>
                  <p>{path.description}</p>
                </div>
                <button
                  className={`path-expand-btn ${expandedPath === path.id ? 'rotated' : ''}`}
                  aria-label="Expand path details"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              {/* ─── Expanded Content ─── */}
              <div className="path-card-body">
                {/* Timeline */}
                <div className="path-timeline">
                  <h4 className="path-section-title">Milestones</h4>
                  <ol className="timeline-steps">
                    {path.steps.map((step, si) => (
                      <li className="timeline-step" key={si} style={{ animationDelay: `${si * 0.06}s` }}>
                        <div className="timeline-marker" style={{ borderColor: path.color }}>
                          <span className="timeline-number" style={{ background: path.color }}>{si + 1}</span>
                        </div>
                        <div className="timeline-content">
                          <strong>{step.title}</strong>
                          <span>{step.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Related Courses */}
                <div className="path-courses">
                  <h4 className="path-section-title">Related courses</h4>
                  <div className="path-course-chips">
                    {path.courses.map((course) => (
                      <Link to="/" className="path-course-chip" key={course}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        {course}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Completion Bar */}
                <div className="path-completion">
                  <div className="path-completion-header">
                    <span>Average completion rate</span>
                    <span className="path-completion-pct" style={{ color: path.color }}>
                      {path.completionRate}%
                    </span>
                  </div>
                  <div className="path-completion-track">
                    <div
                      className="path-completion-fill"
                      style={{
                        width: expandedPath === path.id ? `${path.completionRate}%` : '0%',
                        background: path.color,
                      }}
                    />
                  </div>
                </div>

                {/* CTA */}
                <div className="path-card-cta">
                  <Link to="/" className="primary-action path-start-btn">
                    Start this path
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* ─── How It Works ─── */}
        <section className="path-how-section" id="path-how-it-works">
          <h2>How paths work</h2>
          <div className="path-how-grid">
            <div className="path-how-step">
              <div className="path-how-icon">🎯</div>
              <h4>Pick your goal</h4>
              <p>Choose a path that matches where you want to go — no guessing needed.</p>
            </div>
            <div className="path-how-connector">
              <svg viewBox="0 0 40 24" fill="none" stroke="var(--lime)" strokeWidth="2" strokeDasharray="4 4">
                <line x1="0" y1="12" x2="40" y2="12" />
              </svg>
            </div>
            <div className="path-how-step">
              <div className="path-how-icon">📚</div>
              <h4>Follow milestones</h4>
              <p>Each path is split into clear, doable steps with linked courses and resources.</p>
            </div>
            <div className="path-how-connector">
              <svg viewBox="0 0 40 24" fill="none" stroke="var(--lime)" strokeWidth="2" strokeDasharray="4 4">
                <line x1="0" y1="12" x2="40" y2="12" />
              </svg>
            </div>
            <div className="path-how-step">
              <div className="path-how-icon">🏆</div>
              <h4>Ship real work</h4>
              <p>Every path ends with a tangible outcome — a project, portfolio piece, or skill.</p>
            </div>
          </div>
        </section>

        {/* ─── Bottom CTA ─── */}
        <section className="path-bottom-cta" id="path-cta">
          <div className="path-bottom-cta-inner">
            <h2>Not sure which path to take?</h2>
            <p>Start with "Build Your First Product" — it's the most popular path for newcomers and covers the fundamentals you'll need everywhere.</p>
            <Link to="/" className="primary-action">
              Browse all courses
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </section>
      </div>

      {/* ─── Footer ─── */}
      <footer className="footer">
        © {new Date().getFullYear()} Pathwork · Curated with care
      </footer>
    </div>
  );
}

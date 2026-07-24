import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const highlights = [
  {
    icon: '🔄',
    title: 'Weekly study circles',
    body: 'Join small groups for accountability, critique, and shared momentum. Meet every week, stay consistent.',
    tag: 'Live sessions',
  },
  {
    icon: '💬',
    title: 'Peer feedback',
    body: 'Share your work and get thoughtful suggestions from other builders who understand your journey.',
    tag: 'Collaboration',
  },
  {
    icon: '🏅',
    title: 'Creator challenges',
    body: 'Take part in short challenges that help you publish, practice, and grow your portfolio.',
    tag: 'Monthly events',
  },
  {
    icon: '📖',
    title: 'Resource library',
    body: 'Access curated tools, templates, and reference guides contributed by the community.',
    tag: 'Always free',
  },
  {
    icon: '🎯',
    title: 'Accountability partners',
    body: 'Get matched with a learning buddy who\'s on a similar path. Check in, share wins, stay motivated.',
    tag: 'Personalized',
  },
  {
    icon: '🎙️',
    title: 'Guest AMAs',
    body: 'Monthly sessions with developers, designers, and creators who share real-world career advice.',
    tag: 'Exclusive',
  },
];

const members = [
  {
    name: 'Anya Sharma',
    role: 'Frontend Developer',
    avatar: '👩‍💻',
    quote: 'The study circles kept me accountable when I was about to give up. Now I have 3 projects in my portfolio.',
    path: 'Build Your First Product',
    gradient: 'linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%)',
  },
  {
    name: 'Marcus Chen',
    role: 'Data Analyst',
    avatar: '👨‍🔬',
    quote: 'Peer feedback here is genuinely helpful — not just "looks good." People care about your growth.',
    path: 'AI + Automation Studio',
    gradient: 'linear-gradient(135deg, #FFF3E0 0%, #FFF8E1 100%)',
  },
  {
    name: 'Priya Nair',
    role: 'CS Student',
    avatar: '👩‍🎓',
    quote: 'I went from zero confidence in interviews to landing my first internship. The community made the difference.',
    path: 'Career Ready Creator',
    gradient: 'linear-gradient(135deg, #FCE4EC 0%, #FFF3E0 100%)',
  },
];

const activityFeed = [
  { user: 'Alex K.', action: 'completed', target: 'Python Full Course', time: '2 hours ago', emoji: '🎉' },
  { user: 'Sam L.', action: 'started', target: 'Build Your First Product', time: '3 hours ago', emoji: '🚀' },
  { user: 'Jordan R.', action: 'shared a project in', target: 'Peer Feedback', time: '5 hours ago', emoji: '💡' },
  { user: 'Maya P.', action: 'joined', target: 'Weekly Study Circle #12', time: '8 hours ago', emoji: '🤝' },
  { user: 'Chris T.', action: 'earned badge', target: '7-Day Streak', time: '12 hours ago', emoji: '🔥' },
  { user: 'Leah W.', action: 'completed', target: 'React Full Course', time: '1 day ago', emoji: '✅' },
];

const communityStats = [
  { value: '4,200+', label: 'Active members' },
  { value: '340+', label: 'Projects shared' },
  { value: '52', label: 'Study circles' },
  { value: '96%', label: 'Would recommend' },
];

export default function CommunityPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [visibleActivities, setVisibleActivities] = useState(3);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % members.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-enter">
      <div className="wrap">
        {/* ─── Hero ─── */}
        <section className="page-hero" id="community-hero">
          <div className="eyebrow">A community that helps you stay going</div>
          <h1>Learn alongside others<br />who are building too</h1>
          <p className="sub">
            Connect with peers, exchange progress, and turn learning into a
            shared habit. You don't have to do this alone.
          </p>
        </section>

        {/* ─── Community Stats ─── */}
        <section className={`comm-stats-bar ${statsVisible ? 'visible' : ''}`} id="community-stats">
          {communityStats.map((stat, i) => (
            <div
              className="comm-stat"
              key={stat.label}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="comm-stat-value">{stat.value}</span>
              <span className="comm-stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* ─── What Members Are Doing (Activity Feed + Intro) ─── */}
        <section className="comm-activity-section" id="community-activity">
          <div className="comm-activity-hero">
            <div className="comm-activity-text">
              <h2>What members are doing</h2>
              <p>
                Pathwork members are creating portfolios, shipping side projects, and
                supporting one another through every milestone. Here's a glimpse of today's activity.
              </p>
            </div>
            <div className="comm-activity-feed">
              <div className="comm-feed-header">
                <span className="comm-feed-dot" />
                Live activity
              </div>
              {activityFeed.slice(0, visibleActivities).map((item, i) => (
                <div
                  className="comm-feed-item"
                  key={i}
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <span className="comm-feed-emoji">{item.emoji}</span>
                  <div className="comm-feed-content">
                    <span className="comm-feed-user">{item.user}</span>{' '}
                    {item.action} <strong>{item.target}</strong>
                  </div>
                  <span className="comm-feed-time">{item.time}</span>
                </div>
              ))}
              {visibleActivities < activityFeed.length && (
                <button
                  className="comm-feed-more"
                  onClick={() => setVisibleActivities(activityFeed.length)}
                  id="btn-show-more-activity"
                >
                  Show more activity
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ─── Highlights Grid ─── */}
        <section className="comm-highlights" id="community-highlights">
          <h2 className="comm-section-title">What you'll find here</h2>
          <div className="comm-highlights-grid">
            {highlights.map((item, i) => (
              <article
                className="comm-highlight-card"
                key={item.title}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="comm-highlight-icon">{item.icon}</div>
                <div className="comm-highlight-tag">{item.tag}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <section className="comm-testimonials" id="community-testimonials">
          <h2 className="comm-section-title">From the community</h2>
          <div className="comm-testimonial-carousel">
            {members.map((member, i) => (
              <div
                className={`comm-testimonial-card ${i === activeTestimonial ? 'active' : ''}`}
                key={member.name}
                style={{ background: member.gradient }}
              >
                <div className="comm-testimonial-quote">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" opacity="0.15">
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" fill="currentColor" />
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" fill="currentColor" />
                  </svg>
                  <p>"{member.quote}"</p>
                </div>
                <div className="comm-testimonial-author">
                  <span className="comm-testimonial-avatar">{member.avatar}</span>
                  <div>
                    <strong>{member.name}</strong>
                    <span>{member.role} · {member.path}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="comm-testimonial-dots">
            {members.map((_, i) => (
              <button
                key={i}
                className={`comm-dot ${i === activeTestimonial ? 'active' : ''}`}
                onClick={() => setActiveTestimonial(i)}
                aria-label={`View testimonial ${i + 1}`}
                id={`testimonial-dot-${i}`}
              />
            ))}
          </div>
        </section>

        {/* ─── Community Guidelines ─── */}
        <section className="comm-guidelines" id="community-guidelines">
          <h2 className="comm-section-title">Our community values</h2>
          <div className="comm-values-grid">
            <div className="comm-value">
              <div className="comm-value-num">01</div>
              <h4>Be kind and constructive</h4>
              <p>Every piece of feedback should help someone grow.</p>
            </div>
            <div className="comm-value">
              <div className="comm-value-num">02</div>
              <h4>Show your work</h4>
              <p>Progress over perfection. Share early, share often.</p>
            </div>
            <div className="comm-value">
              <div className="comm-value-num">03</div>
              <h4>Lift others up</h4>
              <p>Celebrate wins, offer help, and build each other up.</p>
            </div>
            <div className="comm-value">
              <div className="comm-value-num">04</div>
              <h4>Stay curious</h4>
              <p>Ask questions, explore new topics, and keep learning.</p>
            </div>
          </div>
        </section>

        {/* ─── Bottom CTA ─── */}
        <section className="comm-bottom-cta" id="community-cta">
          <div className="comm-bottom-cta-inner">
            <span className="comm-cta-emoji">🌱</span>
            <h2>Ready to join the community?</h2>
            <p>
              Start a path, share your first project, or just say hello. Everyone
              here was a beginner once.
            </p>
            <div className="comm-cta-buttons">
              <Link to="/paths" className="primary-action">
                Pick a path to start
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link to="/" className="secondary-action">
                Browse courses
              </Link>
            </div>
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

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState('All');
  const [loading, setLoading] = useState(true);

  // Fetch categories on mount
  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  // Fetch courses whenever active category changes
  useEffect(() => {
    setLoading(true);
    const url =
      active === 'All' ? '/api/courses' : `/api/courses?category=${active}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [active]);

  return (
    <div className="page-enter">
      <div className="wrap">
        {/* ─── Hero ─── */}
        <div className="hero">
          <div className="eyebrow">For you, today</div>
          <h1>
            Recommended learning paths,
            <br />
            <em>tailored to you</em>
          </h1>
          <p className="sub">
            Curated courses based on your interests, activity, and trending
            topics.
          </p>
        </div>

        {/* ─── Filter Pills ─── */}
        <div className="filters" id="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill${active === cat ? ' active' : ''}`}
              onClick={() => setActive(cat)}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ─── Course Grid ─── */}
        {loading ? (
          <div className="loader-wrap">
            <div className="loader"></div>
          </div>
        ) : courses.length === 0 ? (
          <div className="grid">
            <div className="empty-state">
              Nothing here yet — try a different path.
            </div>
          </div>
        ) : (
          <div className="grid" id="course-grid">
            {courses.map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* ─── Footer ─── */}
      <footer className="footer">
        © {new Date().getFullYear()} Pathwork · Curated with care
      </footer>
    </div>
  );
}

/* ─── Card sub-component ─── */
function CourseCard({ course, index }) {
  const c = course;
  const levelClass = c.level.toLowerCase().includes('pro')
    ? 'pro'
    : c.level.toLowerCase().includes('intermediate')
    ? 'intermediate'
    : '';

  return (
    <Link
      to={`/course/${c.id}`}
      className="card"
      style={{ animationDelay: `${index * 0.06}s` }}
      id={`card-${c.id}`}
    >
      <div
        className="thumb"
        style={{ backgroundImage: `url('${c.thumbnail}')` }}
      >
        {/* Play icon overlay */}
        <div className="play-icon">
          <svg viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        {/* Level badge */}
        <div className="level-tag">
          <span className={`level-dot ${levelClass}`}></span>
          {c.level}
        </div>
        {/* Category stamp */}
        <div className="stamp">{c.tag}</div>
      </div>
      <div className="body">
        <h3 className="title">{c.title}</h3>
        <p className="desc">{c.description}</p>
        <div className="meta">
          <span className="rating">{c.rating}</span>
          <span>⏱ {c.duration}</span>
        </div>
      </div>
    </Link>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function CoursePlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch the current course
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`/api/courses/${id}`).then((r) => r.json()),
      fetch('/api/courses').then((r) => r.json()),
    ])
      .then(([current, all]) => {
        setCourse(current);
        setAllCourses(all);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // Scroll to top on course change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="player-page page-enter">
        <div className="empty-state">Course not found.</div>
      </div>
    );
  }

  const levelClass = course.level.toLowerCase().includes('pro')
    ? 'pro'
    : course.level.toLowerCase().includes('intermediate')
    ? 'intermediate'
    : '';

  // "Up Next" = all courses except the current one
  const upNext = allCourses.filter((c) => c.id !== id);

  return (
    <div className="player-page page-enter">
      {/* ─── Back Button ─── */}
      <button
        className="player-back"
        onClick={() => navigate('/')}
        id="btn-back"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to courses
      </button>

      <div className="player-layout">
        {/* ─── Main Column ─── */}
        <div className="player-main">
          {/* Video Embed */}
          <div className="video-container" id="video-player">
            <iframe
              src={`https://www.youtube.com/embed/${course.videoId}?rel=0&modestbranding=1`}
              title={course.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Course Details */}
          <div className="player-info">
            <div className="tag-row">
              <span className="tag-pill">{course.tag}</span>
              <span className="level-pill">
                <span className={`level-dot ${levelClass}`}></span>
                {course.level}
              </span>
            </div>
            <h1>{course.title}</h1>
            <p className="player-desc">{course.description}</p>
            <div className="player-meta-row">
              <span className="rating-val">{course.rating}</span>
              <span>⏱ {course.duration}</span>
              <span>📺 Full Course</span>
            </div>
          </div>
        </div>

        {/* ─── Sidebar: Up Next ─── */}
        <aside className="player-sidebar" id="sidebar-up-next">
          <div className="sidebar-title">Up Next</div>
          {upNext.map((c) => (
            <Link
              to={`/course/${c.id}`}
              key={c.id}
              className={`sidebar-card${c.id === id ? ' active-course' : ''}`}
              id={`sidebar-card-${c.id}`}
            >
              <div
                className="sidebar-card-thumb"
                style={{ backgroundImage: `url('${c.thumbnail}')` }}
              >
                <div className="mini-play">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="sidebar-card-body">
                <div className="sc-title">{c.title}</div>
                <div className="sc-meta">
                  <span className="sc-rating">{c.rating}</span>
                  <span>{c.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </aside>
      </div>
    </div>
  );
}

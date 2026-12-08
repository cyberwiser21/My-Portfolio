import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import ProjectCard from '../components/ProjectCard';
import SpotlightCard from '../components/SpotlightCard';
import { useSEO } from '../hooks/useSEO';
import { staggerContainer, buttonHover, buttonTap, useCanHover } from '../animations/motionVariants';
import { projects, personalInfo } from '../data/portfolioData';

export default function Projects() {
  useSEO({
    title: `Projects & Explorations | ${personalInfo.name}`,
    description: `Explore machine learning research, deep learning architectures, and full-stack web & database projects developed by ${personalInfo.name}.`,
    keywords: 'ECG Arrhythmia Classification, Glucose Prediction, College Complaint Management System, PHP, MySQL, Deep Learning, Python Projects'
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const canHover = useCanHover();

  const categories = useMemo(() => {
    const catSet = new Set(projects.map((p) => p.category));
    return ['All', ...Array.from(catSet)];
  }, []);

  const allTechnologies = useMemo(() => {
    const techSet = new Set();
    projects.forEach((p) => {
      p.technologies.forEach((t) => techSet.add(t));
    });
    return ['All', ...Array.from(techSet).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesTech =
        selectedTech === 'All' || project.technologies.includes(selectedTech);

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [selectedCategory, selectedTech, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTech('All');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategory !== 'All' || selectedTech !== 'All' || searchQuery.trim() !== '';

  return (
    <div className="page-container projects-page">
      <div className="container">
        <div className="section-header">
          <span className="badge">Portfolio</span>
          <h1 className="section-title">Projects & Explorations</h1>
          <p className="section-subtitle">
            Academic machine learning models, predictive regression studies, and full-stack PHP & MySQL web systems—structured around problems solved and technical outcomes.
          </p>
        </div>

        {/* Interactive Search & Filter Control Center */}
        <SpotlightCard
          style={{
            padding: '1.75rem 2rem',
            marginBottom: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          {/* Top Row: Search Input & Result Counter */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '240px', maxWidth: '420px' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, tech (e.g. Python, ResNet50)..."
                className="search-filter-input"
                style={{ width: '100%', paddingLeft: '2.5rem' }}
                aria-label="Search projects"
              />
              <span style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'inline-flex', pointerEvents: 'none' }} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', background: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}
                  title="Clear search"
                  aria-label="Clear search query"
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredProjects.length}</strong> of {projects.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-secondary"
                  style={{ padding: '0.38rem 0.85rem', fontSize: '0.8rem', borderRadius: 'var(--radius-full)' }}
                >
                  Reset Filters ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
              Filter by Category
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? 'btn btn-primary' : 'btn btn-secondary'}
                  style={{
                    padding: '0.45rem 1.15rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.825rem'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills Filter */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
              Filter by Technology
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {allTechnologies.map((tech) => {
                const isSelected = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`tech-chip is-interactive ${isSelected ? 'active' : ''}`}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.775rem',
                      background: isSelected ? 'var(--accent-primary)' : undefined,
                      color: isSelected ? '#ffffff' : undefined,
                      borderColor: isSelected ? 'var(--accent-primary)' : undefined,
                      boxShadow: isSelected ? '0 2px 10px var(--accent-glow)' : 'none'
                    }}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>
        </SpotlightCard>

        {/* Empty Filter State or Projects Grid */}
        {filteredProjects.length === 0 ? (
          <SpotlightCard
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div className="skill-category-icon" style={{ marginBottom: '1rem' }} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>No projects match your current filters</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', marginBottom: '1.75rem', fontSize: '0.95rem' }}>
              Try adjusting your search terms or clearing the selected category and technology filters.
            </p>
            <motion.button
              type="button"
              onClick={resetFilters}
              className="btn btn-primary"
              style={{ fontSize: '0.9rem' }}
              whileHover={canHover ? buttonHover : undefined}
              whileTap={buttonTap}
            >
              Reset All Filters
            </motion.button>
          </SpotlightCard>
        ) : (
          <motion.div
            key={`${selectedCategory}-${selectedTech}-${searchQuery}`}
            className="projects-grid"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                headingTag="h2"
                showFullHighlights={true}
                selectedTech={selectedTech}
                onTechClick={(tech) => setSelectedTech(tech)}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

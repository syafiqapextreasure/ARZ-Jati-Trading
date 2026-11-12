import { useState } from 'react';
import { ArrowRight, Eye, LayoutGrid, List, MapPin, Search } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import './projects.css';

interface ProjectsPageProps {
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

const categories: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'pengubahsuaian', label: 'Pengubahsuaian' },
  { id: 'dalaman', label: 'Dalaman' },
  { id: 'awning', label: 'Awning' },
  { id: 'reka-bentuk', label: 'Reka Bentuk' },
  { id: 'pembinaan', label: 'Pembinaan' },
  { id: 'pengecatan', label: 'Pengecatan & Epoxy' },
  { id: 'lantai', label: 'Jubin & Lantai' },
  { id: 'landskap', label: 'Landskap & Tapak' },
  { id: 'servis', label: 'Servis' },
];

const featured = PROJECTS.find(project => project.slug === 'pengubahsuaian-madrasah-pusat-tahfiz');

export function ProjectsPage({ onOpenLightbox }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]['id']>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const query = searchQuery.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const searchable = [project.title, project.categoryLabel, project.location, project.shortSummary];
    return matchesCategory && searchable.some(value => value.toLowerCase().includes(query));
  });

  return (
    <div className="projects-page">
      <div className="projects-container">
        <section className="projects-hero" aria-labelledby="portfolio-heading">
          <div className="projects-intro">
            <p className="projects-kicker">Hasil kerja kami</p>
            <h1 id="portfolio-heading">Portfolio Projek</h1>
            <p className="projects-lead">
              Terokai hasil kerja ARZ Bina dalam pembinaan, pengubahsuaian, reka bentuk dalaman dan pemasangan awning.
            </p>
          </div>
          {featured && (
            <>
              <div className="projects-hero-image">
                <img
                  src={featured.coverImage}
                  alt="Kerja pengubahsuaian madrasah dengan perancah dan bukaan gerbang"
                  width={1080}
                  height={810}
                  fetchPriority="high"
                />
              </div>
              <div className="projects-feature">
                <p className="projects-kicker">Projek pilihan</p>
                <h2>{featured.title}</h2>
                <a className="projects-button projects-feature-link" href={`/projek/${featured.slug}`}
                  aria-label={`Lihat projek ${featured.title}`}>
                  Lihat Projek <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </>
          )}
        </section>

        <section className="projects-index" aria-labelledby="projects-index-heading">
          <div className="projects-toolbar">
            <h2 id="projects-index-heading">Terokai Projek</h2>
            <div className="projects-search">
              <Search size={20} aria-hidden="true" />
              <input
                type="search"
                aria-label="Cari projek"
                placeholder="Cari projek…"
                value={searchQuery}
                onChange={event => setSearchQuery(event.target.value)}
              />
            </div>
          </div>
          <div className="projects-filters" role="group" aria-label="Kategori projek">
            {categories.map(category => (
              <button className="projects-button" type="button" key={category.id}
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}>
                {category.label}
              </button>
            ))}
          </div>
          <div className="projects-results">
            <p role="status">{filteredProjects.length} projek</p>
            <div className="projects-view" role="group" aria-label="Paparan projek">
              <button className="projects-button" type="button" aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}>
                <LayoutGrid size={16} aria-hidden="true" /> Kad
              </button>
              <button className="projects-button" type="button" aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}>
                <List size={17} aria-hidden="true" /> Senarai
              </button>
            </div>
          </div>
          {filteredProjects.length === 0 ? (
            <div className="projects-empty">
              <h3>Tiada projek dijumpai</h3>
              <p>Cuba kata kunci lain atau set semula penapis.</p>
              <button className="projects-button" type="button" onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}>Set Semula Penapis</button>
            </div>
          ) : (
            <div className={`projects-cards projects-cards--${viewMode}`}>
              {filteredProjects.map(project => (
                <article className="projects-card" key={project.id}>
                  <div className="projects-card-image">
                    <img src={project.coverImage} alt={project.title} loading="lazy" decoding="async" />
                    {project.isRenderConcept && <span className="projects-concept">Konsep 3D</span>}
                    <button className="projects-photo-button" type="button"
                      aria-label={`Buka galeri ${project.title}`}
                      onClick={() => onOpenLightbox(project.gallery, 0, project.title)}>
                      <Eye size={19} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="projects-card-body">
                    <p className="projects-meta">
                      <span>{project.categoryLabel}</span>
                      {project.location && <span><MapPin size={14} aria-hidden="true" /> {project.location}</span>}
                    </p>
                    <h3>{project.title}</h3>
                    <p className="projects-description">{project.shortSummary}</p>
                    <div className="projects-card-actions">
                      <a className="projects-detail-link" href={`/projek/${project.slug}`}
                        aria-label={`Lihat projek ${project.title}`}>
                        Lihat Projek <span><ArrowRight size={16} aria-hidden="true" /></span>
                      </a>
                      {viewMode === 'list' && (
                        <a className="projects-button" target="_blank" rel="noopener noreferrer"
                          href={`https://wa.me/60148196216?text=${encodeURIComponent(`Salam ARZ Jati Trading, saya berminat dengan projek '${project.title}'.`)}`}>
                          Tanya WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

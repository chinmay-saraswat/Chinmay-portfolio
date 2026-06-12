import { ExternalLink, Compass, ShoppingBag, Wallet } from 'lucide-react';
import { Github } from './icons';

export default function Projects() {
  const projectsList = [
    {
      title: 'Roadside Assistance & Proximity Engine (OMAP)',
      techStack: 'Next.js, MongoDB, Redis, Razorpay',
      description: [
        'Architected a real-time assistance platform using Mapbox Geocoding and a Haversine-based proximity search, reducing emergency response times by 25%.',
        'Engineered a high-performance Redis caching layer, reducing location-based query latency by 40% for a database of 1,000+ service providers.',
        'Integrated Razorpay Webhooks for automated subscription management and containerized the suite with Docker.'
      ],
      icon: <Compass className="project-type-icon" />,
      githubLink: 'https://github.com/chinmay-saraswat/OMAP',
      liveLink: 'https://github.com/chinmay-saraswat/OMAP'
    },
    {
      title: 'E-Commerce Analytics Ecosystem',
      techStack: 'React Native, Node.js, TanStack Query, Clerk',
      description: [
        'Developed a dual-platform system with a Mobile App and Admin Dashboard, utilizing MongoDB Aggregation Pipelines for real-time analytics.',
        'Optimized data fetching with TanStack Query for Optimistic Updates, slashing redundant API overhead by 40%.',
        'Implemented secure, stateless authentication via Clerk Auth, supporting Role-Based Access Control (RBAC) for sessions.'
      ],
      icon: <ShoppingBag className="project-type-icon" />,
      githubLink: 'https://github.com/chinmay-saraswat/E-Commerce-Analytics-Ecosystem',
      liveLink: 'https://react-dashboard12.vercel.app/dashboard'
    },
    {
      title: 'Digital Wallet & Transaction Ledger',
      techStack: 'MERN Stack, JWT, MongoDB Transactions',
      description: [
        'Engineered a secure UPI-inspired wallet featuring Atomic Transaction Processing and ACID-compliant transactions for data integrity.',
        'Optimized search with Mongoose Indexing and pagination, achieving sub-200ms retrieval of 5,000+ historical records.',
        'Secured the backend using JWT with HttpOnly cookies and rate-limiting middleware to mitigate brute-force attacks.'
      ],
      icon: <Wallet className="project-type-icon" />,
      githubLink: 'https://github.com/chinmay-saraswat/SecurePay',
      liveLink: 'https://secure-pay-mu.vercel.app/signup'
    }
  ];

  return (
    <section id="projects" className="projects-section section">
      <div className="glow-blob blue" style={{ bottom: '10%', right: '-15%' }}></div>

      <div className="container">
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>

        <div className="grid-3">
          {projectsList.map((proj, idx) => (
            <div key={idx} className="project-card glass-card">
              <div className="project-card-header">
                <div className="project-icon-wrapper">
                  {proj.icon}
                </div>
                <div className="project-links">
                  <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" className="proj-link-icon" aria-label="GitHub Code">
                    <Github size={18} />
                  </a>
                  <a href={proj.liveLink} target="_blank" rel="noopener noreferrer" className="proj-link-icon" aria-label="Live Demo">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-stack">{proj.techStack}</p>
                
                <ul className="project-desc-list">
                  {proj.description.map((desc, dIdx) => (
                    <li key={dIdx}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          position: relative;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 24px;
          text-align: left;
        }

        .project-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .project-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(56, 189, 248, 0.08);
          border: 1px solid rgba(56, 189, 248, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
        }

        .project-type-icon {
          width: 24px;
          height: 24px;
        }

        .project-links {
          display: flex;
          gap: 12px;
        }

        .proj-link-icon {
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }

        .proj-link-icon:hover {
          color: var(--color-primary);
        }

        .project-card-body {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 6px;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .project-stack {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-secondary);
          margin-bottom: 16px;
          letter-spacing: 0.5px;
        }

        .project-desc-list {
          list-style: none;
          padding-left: 0;
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .project-desc-list li {
          position: relative;
          padding-left: 14px;
          margin-bottom: 10px;
        }

        .project-desc-list li:last-child {
          margin-bottom: 0;
        }

        .project-desc-list li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}

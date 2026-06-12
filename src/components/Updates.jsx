import React, { useState, useEffect } from 'react';
import { Rss, Plus, Trash2, Calendar, User, X, Check } from 'lucide-react';

const DEFAULT_POSTS = [
  {
    id: 1,
    title: 'Began Software Engineering Internship at Tecxed',
    author: 'Chinmay Saraswat',
    date: '2026-02-15',
    category: 'Internship',
    content: 'Thrilled to join the engineering team at Tecxed! Working on docker-based container orchestration lifecycle optimizations. Already cut deployment times significantly and setting up real-time websocket monitoring. Stoked to learn more about systems-level development!',
    isSystem: true
  },
  {
    id: 2,
    title: 'Smart India Hackathon (SIH) Finals Experience',
    author: 'Chinmay Saraswat',
    date: '2025-11-20',
    category: 'Milestone',
    content: 'Led my college team to the SIH national finals! We tackled real-world optimization problems, developed algorithms under high pressure, and got invaluable feedback from industry experts. A major learning curve in team dynamics and fast prototyping.',
    isSystem: true
  },
  {
    id: 3,
    title: 'Optimizing Redis Cache on Proximity Engine',
    author: 'Chinmay Saraswat',
    date: '2025-09-10',
    category: 'Project Update',
    content: 'Just deployed a high-performance Redis cache layer to our Roadside Assistance Engine. Reduced overall database latency by 40% when fetching coordinates for over 1,000 service providers. Haversine calculations are running super smoothly!',
    isSystem: true
  }
];

export default function Updates() {
  const [posts, setPosts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form fields
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Blog');
  const [content, setContent] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('chinmay_portfolio_posts');
    if (stored) {
      try {
        setPosts(JSON.parse(stored));
      } catch (e) {
        setPosts(DEFAULT_POSTS);
      }
    } else {
      setPosts(DEFAULT_POSTS);
      localStorage.setItem('chinmay_portfolio_posts', JSON.stringify(DEFAULT_POSTS));
    }
  }, []);

  const savePosts = (newPosts) => {
    setPosts(newPosts);
    localStorage.setItem('chinmay_portfolio_posts', JSON.stringify(newPosts));
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPost = {
      id: Date.now(),
      title,
      author: author.trim() || 'Anonymous Visitor',
      date,
      category,
      content,
      isSystem: false
    };

    const updated = [newPost, ...posts];
    savePosts(updated);

    // Reset Form
    setTitle('');
    setAuthor('');
    setContent('');
    setDate(new Date().toISOString().split('T')[0]);
    setShowAddForm(false);
  };

  const handleDeletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updated = posts.filter(post => post.id !== id);
      savePosts(updated);
    }
  };

  const resetToDefault = () => {
    if (window.confirm('Are you sure you want to reset to default posts? All user-published updates will be deleted.')) {
      savePosts(DEFAULT_POSTS);
    }
  };

  return (
    <section id="updates" className="updates-section section">
      <div className="glow-blob purple" style={{ top: '60%', left: '80%' }}></div>
      <div className="glow-blob pink" style={{ top: '20%', left: '-5%' }}></div>

      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Updates & <span className="gradient-text">Public Blog</span></h2>
          
          <div className="admin-actions">
            <button 
              className={`btn btn-primary publish-toggle-btn`}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? <X size={16} /> : <Plus size={16} />}
              {showAddForm ? 'Close Editor' : 'Publish an Update'}
            </button>
          </div>
        </div>

        {/* Blog Publisher form */}
        {showAddForm && (
          <div className="publisher-panel glass-card animated-slide-up">
            <div className="publisher-panel-header">
              <h3 className="panel-title">
                Publish a New Blog / Update
              </h3>
              <button className="btn btn-secondary btn-sm" onClick={resetToDefault}>
                Reset to Defaults
              </button>
            </div>

            <form onSubmit={handleAddPost} className="new-post-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="post-title">Update Title</label>
                  <input 
                    type="text" 
                    id="post-title" 
                    placeholder="e.g., Visited Chinmay's Portfolio!" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="post-author">Your Name / Handle</label>
                  <input 
                    type="text" 
                    id="post-author" 
                    placeholder="e.g., Jane Doe (or leave blank for Anonymous)" 
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="post-category">Category</label>
                  <select 
                    id="post-category" 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Blog">Blog / Thoughts</option>
                    <option value="Project Update">Project Update</option>
                    <option value="Milestone">Milestone</option>
                    <option value="Guest Post">Guest Post</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="post-date">Publish Date</label>
                  <input 
                    type="date" 
                    id="post-date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="post-content">Write content</label>
                <textarea 
                  id="post-content" 
                  rows="4" 
                  placeholder="Share a comment, feedback, or write a guest blog post..." 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-post-btn">
                Publish Post <Check size={16} />
              </button>
            </form>
          </div>
        )}

        {/* Updates List */}
        <div className="updates-feed">
          {posts.length === 0 ? (
            <div className="empty-feed glass-card">
              <Rss size={36} className="empty-icon" />
              <h3>No updates yet</h3>
              <p>Be the first one to write an update by clicking the button above!</p>
            </div>
          ) : (
            <div className="updates-grid">
              {posts.map((post) => (
                <div key={post.id} className="update-card glass-card">
                  <div className="update-meta">
                    <span className="update-tag">{post.category}</span>
                    <span className="update-date">
                      <Calendar size={12} /> {post.date}
                    </span>
                  </div>
                  
                  <h3 className="update-card-title">{post.title}</h3>
                  <p className="update-content">{post.content}</p>

                  <div className="update-footer">
                    <span className="update-author">
                      <User size={12} /> By {post.author}
                    </span>
                    
                    <button 
                      className="delete-post-btn" 
                      onClick={() => handleDeletePost(post.id)}
                      title="Delete Update"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .updates-section {
          position: relative;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 50px;
        }

        .section-header .section-title {
          margin-bottom: 0;
        }

        .section-header .section-title::after {
          margin: 12px 0 0;
        }

        .publish-toggle-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          padding: 10px 20px;
        }

        .publisher-panel {
          border: 1px dashed var(--color-primary);
          background: rgba(15, 23, 42, 0.9);
          padding: 28px;
          margin-bottom: 40px;
          text-align: left;
        }

        .publisher-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 16px;
          margin-bottom: 24px;
        }

        .panel-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 0.8rem;
          border-radius: 6px;
        }

        .new-post-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group-row {
          display: flex;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex-grow: 1;
          width: 50%;
        }

        label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        input, textarea, select {
          background: rgba(7, 10, 19, 0.6);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 10px 14px;
          color: var(--text-primary);
          font-size: 0.9rem;
          transition: all var(--transition-fast);
          width: 100%;
        }

        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 8px rgba(56, 189, 248, 0.25);
        }

        select option {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .submit-post-btn {
          align-self: flex-start;
        }

        .updates-feed {
          margin-top: 30px;
        }

        .empty-feed {
          padding: 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .empty-icon {
          color: var(--text-muted);
          animation: pulseGlow 3s infinite;
        }

        .updates-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .update-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          text-align: left;
          height: 100%;
        }

        .update-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .update-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .update-date {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .update-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .update-content {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex-grow: 1;
          margin-bottom: 20px;
        }

        .update-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 14px;
          margin-top: auto;
        }

        .update-author {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .delete-post-btn {
          background: rgba(244, 63, 94, 0.1);
          border: 1px solid rgba(244, 63, 94, 0.2);
          color: var(--color-accent);
          padding: 4px 8px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          transition: all var(--transition-fast);
        }

        .delete-post-btn:hover {
          background: var(--color-accent);
          color: #070a13;
          transform: translateY(-1px);
        }

        @media (max-width: 992px) {
          .updates-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          .form-group-row {
            flex-direction: column;
            gap: 16px;
          }
          .form-group {
            width: 100%;
          }
          .updates-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

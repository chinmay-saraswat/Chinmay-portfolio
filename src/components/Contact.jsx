import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, GraduationCap, Users, Calendar } from 'lucide-react';
import { Github, Linkedin, Leetcode } from './icons';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState(''); // '', 'sending', 'success', 'error'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setFormStatus('sending');
    
    // Simulate sending message
    setTimeout(() => {
      setFormStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      
      // Clear message after 4s
      setTimeout(() => setFormStatus(''), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section section">
      <div className="glow-blob blue" style={{ bottom: '-5%', left: '10%' }}></div>
      <div className="glow-blob purple" style={{ bottom: '20%', left: '80%' }}></div>

      <div className="container">
        <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>

        <div className="grid-2">
          {/* Left: Background Info (Education, Leadership, Direct Info) */}
          <div className="info-column">
            
            {/* Education Box */}
            <div className="background-card glass-card">
              <div className="card-header">
                <div className="icon-wrapper purple-glow">
                  <GraduationCap size={20} />
                </div>
                <h3>Education</h3>
              </div>
              <div className="card-body">
                <h4 className="edu-title">B.Tech in Computer Science & Engineering</h4>
                <p className="edu-school gradient-text">Gurukul Kangri Vishwavidyalaya, Haridwar</p>
                <div className="edu-meta">
                  <span><Calendar size={12} /> 2022 - 2026</span>
                  <span className="edu-cgpa">CGPA: 8.3 / 10</span>
                </div>
              </div>
            </div>

            {/* Leadership Box */}
            <div className="background-card glass-card">
              <div className="card-header">
                <div className="icon-wrapper blue-glow">
                  <Users size={20} />
                </div>
                <h3>Leadership & Impact</h3>
              </div>
              <div className="card-body leadership-body">
                <div className="leadership-item">
                  <h4 className="lead-title">Organizer, Job Fair 2025</h4>
                  <p className="lead-desc">Deployed MERN platform supporting 1,200+ active users with 99.9% reliability and zero-latency registration workflows.</p>
                </div>
                <div className="leadership-item">
                  <h4 className="lead-title">Technical Speaker</h4>
                  <p className="lead-desc">Conducted AI & Cybersecurity seminars for 500+ students and managed 90K+ annual budget for technical orchestrations.</p>
                </div>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="contact-details">
              <a href="mailto:chinmaysaraswat2003@gmail.com" className="details-item glass-card">
                <Mail className="detail-icon" />
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">chinmaysaraswat2003@gmail.com</span>
                </div>
              </a>

              <a href="tel:+918273639550" className="details-item glass-card">
                <Phone className="detail-icon" />
                <div>
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">+91-8273639550</span>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/chinmay-saraswat-786637255/" target="_blank" rel="noopener noreferrer" className="details-item glass-card">
                <Linkedin className="detail-icon" />
                <div>
                  <span className="detail-label">LinkedIn</span>
                  <span className="detail-value">chinmay-saraswat-786637255</span>
                </div>
              </a>

              <a href="https://github.com/chinmay-saraswat" target="_blank" rel="noopener noreferrer" className="details-item glass-card">
                <Github className="detail-icon" />
                <div>
                  <span className="detail-label">GitHub</span>
                  <span className="detail-value">chinmay-saraswat</span>
                </div>
              </a>

              <a href="https://leetcode.com/u/hii_devoo/" target="_blank" rel="noopener noreferrer" className="details-item glass-card">
                <Leetcode className="detail-icon" />
                <div>
                  <span className="detail-label">LeetCode</span>
                  <span className="detail-value">hii_devoo</span>
                </div>
              </a>

              <div className="details-item glass-card">
                <MapPin className="detail-icon" />
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">Haridwar, Uttarakhand, India</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Message Form */}
          <div className="form-column">
            <div className="contact-form-card glass-card">
              <h3>Send Message</h3>
              <p className="form-intro">Have a project proposal, job opportunity, or just want to say hi? Write to me directly!</p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="user-name">Your Name</label>
                  <input 
                    type="text" 
                    id="user-name" 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-email">Email Address</label>
                  <input 
                    type="email" 
                    id="user-email" 
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-subject">Subject</label>
                  <input 
                    type="text" 
                    id="user-subject" 
                    placeholder="What is this regarding?" 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-message">Your Message</label>
                  <textarea 
                    id="user-message" 
                    rows="5" 
                    placeholder="Tell me about your project or inquiry..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary form-submit-btn" 
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>

                {formStatus === 'success' && (
                  <div className="form-alert success animated-fade">
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="form-alert error animated-fade">
                    Something went wrong. Please check your network and try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
        }

        .info-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
          text-align: left;
        }

        .background-card {
          padding: 24px;
        }

        .background-card .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
        }

        .icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .purple-glow {
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.15);
          color: var(--color-secondary);
        }

        .blue-glow {
          background: rgba(56, 189, 248, 0.08);
          border: 1px solid rgba(56, 189, 248, 0.15);
          color: var(--color-primary);
        }

        .edu-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .edu-school {
          font-size: 0.95rem;
          font-weight: 600;
          margin: 4px 0 10px;
        }

        .edu-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .edu-cgpa {
          font-weight: 600;
          color: var(--color-primary);
        }

        .leadership-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .lead-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .lead-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-top: 4px;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .details-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          background: rgba(15, 23, 42, 0.4);
        }

        .details-item:hover {
          border-color: var(--color-primary);
          background: rgba(56, 189, 248, 0.05);
          transform: translateX(4px);
        }

        .detail-icon {
          color: var(--color-primary);
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .detail-label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-value {
          display: block;
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-top: 2px;
        }

        .form-column {
          text-align: left;
        }

        .contact-form-card {
          padding: 36px;
          height: 100%;
        }

        .contact-form-card h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        .form-intro {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-submit-btn {
          width: 100%;
          margin-top: 6px;
        }

        .form-alert {
          padding: 12px;
          border-radius: 8px;
          font-size: 0.88rem;
          font-weight: 500;
          text-align: center;
          margin-top: 14px;
        }

        .form-alert.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .form-alert.error {
          background: rgba(244, 63, 94, 0.1);
          border: 1px solid rgba(244, 63, 94, 0.2);
          color: var(--color-accent);
        }

        @media (max-width: 768px) {
          .contact-form-card {
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}

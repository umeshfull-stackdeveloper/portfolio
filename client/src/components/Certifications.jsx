import { useState, useEffect } from 'react';
import {
  Eye,
  Download,
  X,
  Calendar,
  Landmark,
  ShieldCheck,
  ExternalLink,
  FileText,
  FileWarning,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const getOriginalFileName = (filePath) => {
  if (!filePath) return '';
  return filePath.split('/').pop() || 'certificate.pdf';
};

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    if (!selectedCert) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const totalCount = CERTIFICATIONS.length;
  const verifiedCount = CERTIFICATIONS.filter((c) => c.verified).length;

  return (
    <section id="certifications" className="cert-section">
      <div className="blob-shape blob-2" style={{ top: '20%', left: '5%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Credentials &amp; Training</span>
        </div>

        <div className="cert-heading-row">
          <h2 className="section-title">
            Licenses &amp; Certifications{' '}
            <span className="cert-count-badge" aria-label={`${totalCount} certifications listed`}>
              ({totalCount})
            </span>
          </h2>
          <p className="section-subtitle">
            {totalCount} documented credentials ({verifiedCount} verified with attached certificate files) across wireless systems, AI, database foundations, and web engineering.
          </p>
        </div>

        <div className="cert-cards-grid">
          {CERTIFICATIONS.map((cert) => {
            const hasImage = Boolean(cert.certificateImage) && !failedImages[cert.id];
            const hasFile = Boolean(cert.certificateFile);
            const canPreview = hasImage || hasFile;

            return (
              <article key={cert.id} className="cert-card">
                {/* 1. Category & Genuine Verification Badge */}
                <div className="cert-card-top">
                  <span className="cert-category-pill">{cert.category}</span>
                  {cert.verified && (
                    <span className="cert-verified-pill">
                      <ShieldCheck size={13} aria-hidden="true" />
                      Verified
                    </span>
                  )}
                </div>

                {/* 2. Consistent Certificate Preview Area */}
                <div className="cert-preview-frame">
                  {hasImage ? (
                    <img
                      src={cert.certificateImage}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      className="cert-preview-img"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [cert.id]: true,
                        }))
                      }
                    />
                  ) : hasFile ? (
                    <div className="cert-unavailable-box">
                      <FileText size={28} className="cert-unavailable-icon" aria-hidden="true" />
                      <span className="cert-unavailable-text">PDF Document Attached</span>
                      <span className="cert-unavailable-sub">{getOriginalFileName(cert.certificateFile)}</span>
                    </div>
                  ) : (
                    <div className="cert-unavailable-box">
                      <FileWarning size={26} className="cert-unavailable-icon" aria-hidden="true" />
                      <span className="cert-unavailable-text">Certificate Preview Unavailable</span>
                    </div>
                  )}
                </div>

                {/* 3. Structured Metadata */}
                <div className="cert-body">
                  <h3 className="cert-title">{cert.title}</h3>

                  <div className="cert-meta-row">
                    <span className="cert-issuer">
                      <Landmark size={14} aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    {cert.issueDate && (
                      <span className="cert-date">
                        <Calendar size={14} aria-hidden="true" />
                        {cert.issueDate}
                      </span>
                    )}
                  </div>

                  {cert.description && <p className="cert-desc">{cert.description}</p>}

                  {cert.credentialId && (
                    <div className="cert-cred-id">
                      <span>Credential ID:</span> <strong>{cert.credentialId}</strong>
                    </div>
                  )}
                </div>

                {/* 4. Aligned Action Buttons */}
                <div className="cert-actions">
                  <button
                    type="button"
                    disabled={!canPreview}
                    onClick={() => canPreview && setSelectedCert(cert)}
                    className={`cert-btn cert-btn-preview ${!canPreview ? 'cert-btn-disabled' : ''}`}
                    title={canPreview ? 'Preview certificate in full view' : 'No certificate file attached'}
                  >
                    <Eye size={14} aria-hidden="true" />
                    Preview Certificate
                  </button>

                  {hasFile ? (
                    <a
                      href={cert.certificateFile}
                      download={getOriginalFileName(cert.certificateFile)}
                      className="cert-btn cert-btn-download"
                    >
                      <Download size={14} aria-hidden="true" />
                      Download Certificate
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="cert-btn cert-btn-download cert-btn-disabled"
                      title="No certificate file available for download"
                    >
                      <Download size={14} aria-hidden="true" />
                      Download Certificate
                    </button>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-btn cert-btn-verify"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Verify Credential
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Certificate Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
        >
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close certificate preview"
              onClick={() => setSelectedCert(null)}
              className="cert-modal-close"
            >
              <X size={18} />
            </button>

            <div className="cert-modal-header">
              <div className="cert-modal-badges">
                <span className="cert-category-pill">{selectedCert.category}</span>
                {selectedCert.verified && (
                  <span className="cert-verified-pill">
                    <ShieldCheck size={13} aria-hidden="true" />
                    Verified
                  </span>
                )}
              </div>
              <h3 id="cert-modal-title" className="cert-modal-title">
                {selectedCert.title}
              </h3>
              <div className="cert-meta-row" style={{ marginTop: '0.35rem' }}>
                <span className="cert-issuer">
                  <Landmark size={14} aria-hidden="true" />
                  {selectedCert.issuer}
                </span>
                {selectedCert.issueDate && (
                  <span className="cert-date">
                    <Calendar size={14} aria-hidden="true" />
                    {selectedCert.issueDate}
                  </span>
                )}
                {selectedCert.credentialId && (
                  <span className="cert-modal-cred-id">ID: {selectedCert.credentialId}</span>
                )}
              </div>
            </div>

            <div className="cert-modal-viewer">
              {selectedCert.certificateImage && !failedImages[selectedCert.id] ? (
                <img
                  src={selectedCert.certificateImage}
                  alt={`${selectedCert.title} full certificate`}
                  className="cert-modal-img"
                />
              ) : selectedCert.certificateFile ? (
                <iframe
                  src={selectedCert.certificateFile}
                  title={`${selectedCert.title} PDF preview`}
                  className="cert-modal-iframe"
                />
              ) : (
                <div className="cert-unavailable-box" style={{ minHeight: '260px' }}>
                  <FileWarning size={32} className="cert-unavailable-icon" aria-hidden="true" />
                  <span className="cert-unavailable-text">Certificate Preview Unavailable</span>
                </div>
              )}
            </div>

            {selectedCert.description && <p className="cert-modal-desc">{selectedCert.description}</p>}

            <div className="cert-modal-footer">
              {selectedCert.certificateFile ? (
                <a
                  href={selectedCert.certificateFile}
                  download={getOriginalFileName(selectedCert.certificateFile)}
                  className="cert-btn cert-btn-download"
                >
                  <Download size={15} aria-hidden="true" />
                  Download Certificate
                </a>
              ) : (
                <button type="button" disabled className="cert-btn cert-btn-download cert-btn-disabled">
                  <Download size={15} aria-hidden="true" />
                  Download Certificate
                </button>
              )}

              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-btn cert-btn-verify"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Verify Credential
                </a>
              )}

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="cert-btn cert-btn-preview"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .cert-section {
          background-color: var(--bg-primary);
          transition: background-color var(--transition-normal);
        }

        .cert-count-badge {
          color: var(--accent);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.78em;
          vertical-align: middle;
        }

        .cert-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        .cert-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          height: 100%;
          padding: 20px;
          border-radius: 16px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.35);
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }

        .cert-card:hover {
          transform: translateY(-4px);
          border-color: rgba(var(--accent-rgb), 0.45);
          box-shadow: 0 14px 28px -14px rgba(var(--accent-rgb), 0.22);
        }

        .cert-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-height: 28px;
        }

        .cert-category-pill {
          display: inline-flex;
          align-items: center;
          padding: 4px 10px;
          border-radius: 9999px;
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.28);
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          line-height: 1.25;
          max-width: 100%;
        }

        .cert-verified-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          border-radius: 9999px;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.32);
          color: #10b981;
          font-size: 11.5px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .cert-preview-frame {
          height: 176px;
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(var(--accent-rgb), 0.18);
          background: #050b18;
          padding: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        :root:not(.dark) .cert-preview-frame {
          background: #f1f5f9;
        }

        .cert-preview-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          border-radius: 6px;
        }

        .cert-unavailable-box {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-align: center;
          padding: 12px;
          border-radius: 8px;
          border: 1px dashed rgba(148, 163, 184, 0.24);
          color: var(--text-muted);
        }

        .cert-unavailable-icon {
          color: rgba(var(--accent-rgb), 0.65);
        }

        .cert-unavailable-text {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .cert-unavailable-sub {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          word-break: break-all;
        }

        .cert-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        .cert-title {
          font-size: 17.5px;
          font-weight: 600;
          line-height: 1.35;
          color: var(--text-primary);
          font-family: var(--font-display);
          margin: 0;
          min-height: 48px;
        }

        .cert-meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 14px;
          font-size: 13px;
        }

        .cert-issuer {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
          color: var(--accent);
        }

        .cert-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 12px;
        }

        .cert-desc {
          font-size: 13.5px;
          line-height: 1.55;
          color: var(--text-secondary);
          margin: 2px 0 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cert-cred-id {
          margin-top: auto;
          padding-top: 6px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          word-break: break-word;
        }

        .cert-cred-id strong {
          color: var(--text-primary);
        }

        .cert-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid var(--border-color);
          margin-top: auto;
        }

        .cert-btn {
          flex: 1 1 calc(50% - 4px);
          height: 36px;
          padding: 0 10px;
          border-radius: 9px;
          font-size: 12.5px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
        }

        .cert-btn-preview {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }

        .cert-btn-preview:hover:not(:disabled) {
          border-color: var(--accent);
          color: var(--accent);
          background: rgba(var(--accent-rgb), 0.08);
        }

        .cert-btn-download {
          background: var(--accent);
          color: #ffffff;
          border: 1px solid var(--accent);
        }

        .cert-btn-download:hover:not(:disabled):not(.cert-btn-disabled) {
          filter: brightness(1.08);
        }

        .cert-btn-verify {
          flex: 1 1 100%;
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.35);
        }

        .cert-btn-verify:hover {
          background: rgba(16, 185, 129, 0.2);
        }

        .cert-btn-disabled,
        .cert-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          background: rgba(148, 163, 184, 0.1);
          color: var(--text-muted);
          border-color: var(--border-color);
          filter: none;
        }

        .cert-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 7, 18, 0.86);
          backdrop-filter: blur(12px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .cert-modal-dialog {
          width: 100%;
          max-width: 780px;
          max-height: 92vh;
          overflow-y: auto;
          border-radius: 20px;
          border: 1px solid rgba(var(--accent-rgb), 0.3);
          background: var(--bg-secondary);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
          position: relative;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          animation: certModalIn 0.25s ease-out;
        }

        .cert-modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: rgba(15, 23, 42, 0.75);
          color: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .cert-modal-header {
          padding-right: 2.5rem;
        }

        .cert-modal-badges {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 0.5rem;
        }

        .cert-modal-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .cert-modal-cred-id {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-secondary);
        }

        .cert-modal-viewer {
          border-radius: 12px;
          border: 1px solid rgba(var(--accent-rgb), 0.2);
          background: #030712;
          padding: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cert-modal-img {
          width: 100%;
          max-height: 58vh;
          object-fit: contain;
          display: block;
          border-radius: 6px;
        }

        .cert-modal-iframe {
          width: 100%;
          height: 58vh;
          border: none;
          border-radius: 6px;
          background: #ffffff;
        }

        .cert-modal-desc {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .cert-modal-footer {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding-top: 0.5rem;
          border-top: 1px solid var(--border-color);
        }

        .cert-modal-footer .cert-btn {
          flex: 1;
          min-width: 140px;
          height: 40px;
        }

        @keyframes certModalIn {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @media (max-width: 1024px) {
          .cert-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .cert-cards-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: auto;
          }
          .cert-title {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;

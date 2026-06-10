"use client";

import Link from 'next/link';

const footerSections = [
  {
    title: 'PRODUIT',
    links: [
      { label: 'Fonctionnalités', href: '#' },
      { label: 'Tarification', href: '#' },
      { label: 'API Docs', href: '#' },
    ],
  },
  {
    title: 'COMPAGNIE',
    links: [
      { label: 'À propos', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Carrières', href: '#' },
    ],
  },
  {
    title: 'LÉGAL',
    links: [
      { label: 'Politique de confidentialité', href: '#' },
      { label: "Termes d'utilisation", href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="topSection">
          <div className="brand">
            <div className="logoWrapper">
              <div className="logoIcon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18M3 7v1a3 3 0 003 3h0a3 3 0 003-3V7m0 0V5a2 2 0 012-2h2a2 2 0 012 2v2m0 0v1a3 3 0 003 3h0a3 3 0 003-3V7M5 21V11M19 21V11M12 21V11" />
                </svg>
              </div>

              <span className="logoText">Architlab</span>
            </div>

            <p className="description">
              La plateforme collaborative de référence pour les professionnels du
              BTP. Versioning, BIM et traçabilité pour des projets sans failles.
            </p>

            <div className="socials">
              {['LinkedIn', 'Twitter', 'GitHub'].map((s) => (
                <div key={s} className="socialIcon">
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          <div className="linksWrapper">
            {footerSections.map((section) => (
              <div key={section.title}>
                <p className="sectionTitle">{section.title}</p>

                <div className="links">
                  {section.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="footerLink"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bottomSection">
          <span className="copyright">
            © 2024 Architlab. The Digital Atelier for BTP Professionals.
          </span>

          <span className="madeIn">
            Made with precision in France 🇫🇷
          </span>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #00366b;
          color: #fff;
        }

        .container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 64px 48px 32px;
        }

        .topSection {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 48px;
        }

        .brand {
          max-width: 320px;
        }

        .logoWrapper {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .logoIcon {
          width: 28px;
          height: 28px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 7px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logoText {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .description {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
        }

        .socials {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .socialIcon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .socialIcon:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .socialIcon svg {
          fill: rgba(255, 255, 255, 0.5);
        }

        .linksWrapper {
          display: flex;
          gap: 64px;
          flex-wrap: wrap;
        }

        .sectionTitle {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.4);
          margin-bottom: 20px;
        }

        .links {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footerLink {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footerLink:hover {
          color: #ffffff;
        }

        .bottomSection {
          margin-top: 64px;
          padding-top: 24px;
          border-top: 1px solid rgba(195, 198, 209, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .copyright {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.45);
        }

        .madeIn {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.25);
        }

        @media (max-width: 768px) {
          .container {
            padding: 48px 24px 24px;
          }

          .topSection {
            flex-direction: column;
          }

          .linksWrapper {
            gap: 40px;
          }

          .bottomSection {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
    </footer>
  );
}
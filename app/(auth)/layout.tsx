import styles from "./layout.module.css";

interface AuthLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
}

export default function AuthLayout({ children , backgroundImage = "/images/auth-bg.jpg"}: AuthLayoutProps) {
  return (
    <div className={styles.container}>
      <div className={styles.formPanel}>
        <div className={styles.formContent}>
          {children}
        </div>
      </div>

      <div className={styles.sidePanel}>
        <div
          className={styles.panel}
          style={{
            backgroundImage: `
              linear-gradient(0deg, rgba(30,58,138,0.2), rgba(30,58,138,0.2)),
              url(${backgroundImage})
            `,
          }}
        >
          <div className={styles.overlay} />

          <div className={styles.content}>
            {/* Logo */}
            <div className={styles.logo}>
              <svg width="39" height="39" viewBox="0 0 39 39" fill="none">
                <path
                  d="M19.5 2L2 37h35L19.5 2z"
                  fill="white"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>
              <span className={styles.logoText}>rchitlab</span>
            </div>

            {/* Tagline */}
            <h1 className={styles.tagline}>
              Construire avec précision,
              <br />
              Gérer avec aisance
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
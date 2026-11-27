import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.title}>เชษฐา เสริมแก้ว • Full-Stack & UI Explorer</p>
      <address className={styles.info}>
        นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ • รันบน Next.js + Docker
        <br />
        อีเมล:{" "}
        <a
          href="mailto:69319010007@bncc.ac.th"
          className="text-cyan-400 underline hover:text-cyan-300"
        >
          69319010007@bncc.ac.th
        </a>
      </address>
      <p className={styles.info}>© 2569 สงวนลิขสิทธิ์</p>
    </footer>
  );
}
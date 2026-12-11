import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}

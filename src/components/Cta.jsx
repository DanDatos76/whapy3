import styles from "../styles/Cta.module.css";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function Cta() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.card}>
        <h2 className={styles.title}>
          ¿Querés Empezar Tu Proyecto Con <br /> Nosotros?
        </h2>
        <p className={styles.subtitle}>
          Escribinos Por WhatsApp, Mandanos Un Mail O Hablá Directo Con Nuestro Equipo.
        </p>
        <div className={styles.buttons}>
          <a href="https://wa.me/5491111111111" className={styles.button}>
            <FaWhatsapp className={styles.icon} /> WhatsApp
          </a>
          <a href="https://instagram.com" className={styles.button}>
            <FaInstagram className={styles.icon} /> Instagram
          </a>
          <a href="#agenda" className={styles.button}>
            Agendar Reunión
          </a>
        </div>
      </div>
    </section>
  );
}

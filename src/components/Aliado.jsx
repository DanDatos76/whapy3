"use client";
import styles from "../styles/Aliado.module.css";

export default function Aliado() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}></div>

      <div className={styles.container}>
        <h1 className={styles.title}>
          Tu Aliado Digital Para El <br /> Éxito De Tu Empresa
        </h1>
        <p className={styles.subtitle}>
          Whapy Es Una Plataforma Que Ayuda A Negocios Y Profesionales A Aumentar
          Ventas, Ingresos y Eficiencia Con Herramientas Accesibles E Integrales.
        </p>
        <button className={styles.button}>Agendar Reunión</button>
      </div>
    </section>
  );
}

import styles from "../styles/Team.module.css";

const team = [
  {
    name: "Dylan Agostini",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Javier Almada",
    role: "COO",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    name: "Santiago Escobar",
    role: "Head of Design",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    name: "Iara Silveira",
    role: "Head of People",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Micaela Silveira",
    role: "Social Media Manager",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    name: "Lucas Fernández",
    role: "Tech Lead",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
];

export default function Team() {
  return (
    <section className={styles.teamSection}>
      <h3 className={styles.subtitle}>Conoce A Nuestros</h3>
      <h2 className={styles.title}>Teams Leaders</h2>
      <p className={styles.description}>
        Estas Son Las 6 Personas Encargadas De Las Principales Áreas
      </p>

      <div className={styles.teamGrid}>
        {team.map((member, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={member.image} alt={member.name} />
            </div>
            <h4 className={styles.name}>{member.name}</h4>
            <p className={styles.role}>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

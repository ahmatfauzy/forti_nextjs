import styles from "./page.module.css";
import InfoItem from "./components/InfoItem";
import NavBar from "./components/NavBar";

export default function Home() {
  return (
    <div>
      <NavBar brand="Ahmat Fauzi - Home page" />
      <div className={styles.container}>
        <h1 className={styles.title}>Ahmat Fauzi</h1>
        <h2 className={styles.subtitle}>Software Engineer</h2>
        
        <InfoItem />
      </div>
    </div>
  );
}
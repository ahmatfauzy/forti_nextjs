import styles from "./NavBar.module.css"

type NavBarProps = {
    brand: string;
}

export default function NavBar({brand}: NavBarProps) {
    return (
        <nav className={styles.navBar}>
            <span className={styles.logo}>{brand}</span>
            <ul className={styles.navLinks}>
                <li><a href="/">Home</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
        </nav>
    )
}
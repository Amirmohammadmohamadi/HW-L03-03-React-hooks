import styles from "./header.module.scss"

const Header = ({label})=> {
    return <div className={styles.headerWrapper}><h1>{label}</h1></div>
};

export default Header;
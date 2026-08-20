import styles from "./customButton.module.scss"

const CustomButton = ({label , variant="primary" , onClick })=> {
    return <button className={styles[variant]} onClick={onClick}>{label}</button>
};

export default CustomButton;
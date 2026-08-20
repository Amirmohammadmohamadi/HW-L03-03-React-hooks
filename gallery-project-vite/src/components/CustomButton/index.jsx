import styles from "./customButton.module.scss";

const CustomButton = ({ label, onClick }) => {
  return (
    <button className={styles.button} onClick={onClick}>
      {label}
    </button>
  );
};

export default CustomButton;

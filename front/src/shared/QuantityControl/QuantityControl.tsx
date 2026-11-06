import styles from "./quantityControl.module.css";

const QuantityControl = ({ onDecrease, quantity, onIncrease }) => {
  return (
    <div className={styles.quantity} onClick={(e) => e.stopPropagation()}>
      <button onClick={onDecrease}>-</button>
      <strong>{quantity}</strong>
      <button onClick={onIncrease}>+</button>
    </div>
  );
};

export default QuantityControl;

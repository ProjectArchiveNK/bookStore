import styles from "../checkout.module.css";
import { CheckOutlined } from "@ant-design/icons";
import CopyButton from "../../../shared/CopyButton/CopyButton";

const OrderNumberStep = ({ orderNumber, isLoading, onSubmit }) => {
  return (
    <div className={styles.content}>
      <h3>Заказ почти оформлен!</h3>

      <div className={styles.orderNumber}>
        <p>
          Номер заказа: <strong>{orderNumber}</strong>
        </p>

        <CopyButton />
      </div>

      <div className={styles.infoBlock}>
        <p>Заказ придёт на почту, автор свяжется выбранным способом.</p>
        <p>Номер заказа появится сверху и в корзине.</p>
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading}
        className={`${styles.orderButton} ${styles.button}`}
      >
        <CheckOutlined />
        {isLoading ? "Отправка..." : "Оформить заказ"}
      </button>
    </div>
  );
};

export default OrderNumberStep;

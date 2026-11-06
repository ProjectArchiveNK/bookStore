import styles from "../checkout.module.css";
import { Divider } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store/store";

const ConfirmationStep = ({
  formData,
  booksCart,
  totalPrice,
  onBack,
  onNext,
}) => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);

  return (
    <div className={styles.content}>
      <h3>Подтверждение заказа</h3>

      <div className={styles.info}>
        <div className={styles.infoRow}>
          <strong>Имя:</strong>
          <p>{formData.name}</p>
        </div>

        <div className={styles.infoRow}>
          <strong>Email:</strong>
          <p>{formData.email}</p>
        </div>

        <div className={styles.infoRow}>
          <strong>Telegram:</strong>
          <p>{formData.telegram}</p>
        </div>

        <div>
          <strong>Книги:</strong>

          {booksCart.map((book) => (
            <div key={book.id} className={styles.infoRow}>
              <p>
                {book.bookName} (
                {book.version === "printed" ? "Печатная" : "Электронная"}) ×
                {book.quantity}
              </p>

              <p>
                {(
                  (book.version === "printed"
                    ? book.printPrice
                    : book.bookPrice) * book.quantity
                ).toLocaleString("ru-RU")}{" "}
                ₽
              </p>
            </div>
          ))}
        </div>

        <Divider style={{ backgroundColor: "black" }} />

        <div className={styles.infoRow}>
          <strong>Итого:</strong>

          <strong>{totalPrice.toLocaleString("ru-RU")} ₽</strong>
        </div>
      </div>

      <div className={styles.confirmationStep}>
        {orderNumber && (
          <p>При оформлении нового заказа вы получите новый номер заказа.</p>
        )}

        <div className={styles.orderActions}>
          <button
            onClick={onBack}
            className={`${styles.navigationButton} ${styles.button}`}
          >
            <ArrowLeftOutlined />
            Назад
          </button>

          <button
            onClick={onNext}
            className={`${styles.next} ${styles.button}`}
          >
            Далее
            <ArrowRightOutlined />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationStep;

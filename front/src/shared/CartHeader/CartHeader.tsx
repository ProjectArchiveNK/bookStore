import styles from "./cartHeader.module.css";
import type { RootState } from "../../app/store/store";
import { useDispatch, useSelector } from "react-redux";
import CopyButton from "../CopyButton/CopyButton";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import { clearCart } from "../../app/store/cartSlice";

const CartHeader = ({ booksCart, isBuyNow = false }) => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper__orderActions}>
      <div className={styles.wrapper__numberOrder}>
        {orderNumber ? (
          <div className={styles.wrapper__orderInfo}>
            <p className={styles.orderInfo__text}>
              <span className={styles.orderInfo__label}>Ваш заказ:</span>
              <span className={styles.orderInfo__numberLabel}>№:</span>
              <strong>{orderNumber}</strong>
            </p>

            <CopyButton />
          </div>
        ) : (
          <div className={styles.wrapper__orderPlaceholder}>
            <p className={styles.wrapper__orderTest}>
              Номер заказа появится здесь
            </p>

            <p className={styles.orderLabel}>Номер заказа</p>
          </div>
        )}
      </div>

      {booksCart.length > 0 && !isBuyNow ? (
        <button
          onClick={() => dispatch(clearCart())}
          className={styles.wrapper__catalogClear}
        >
          <span className={styles.wrapper__catalogClearText}>
            Очистить корзину
          </span>
          <DeleteOutlined />
        </button>
      ) : (
        <button
          onClick={() => navigate("/catalog")}
          className={styles.wrapper__catalogButton}
        >
          <SearchOutlined />
          <span className={styles.wrapper__catalogButtonText}>
            Перейти в каталог
          </span>
        </button>
      )}
    </div>
  );
};

export default CartHeader;

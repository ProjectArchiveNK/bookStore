import styles from "./cartHeader.module.css";
import type { RootState } from "../../app/store/store";
import { useSelector } from "react-redux";
import CopyButton from "../CopyButton/CopyButton";
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";

const CartHeader = ({ booksCart, onClear }) => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper__orderActions}>
      <div className={styles.wrapper__numberOrder}>
        {orderNumber ? (
          <>
            <div className={styles.wrapper__orderInfo}>
              <p>
                Ваш заказ: <strong>{orderNumber}</strong>
              </p>

              <CopyButton />
            </div>

            <p className={styles.wrapper__orderHint}>
              Отправьте номер заказа автору
            </p>
          </>
        ) : (
          <p>Номер заказа появится здесь</p>
        )}
      </div>

      {booksCart.length > 0 ? (
        <button onClick={onClear} className={styles.wrapper__catalogClear}>
          Очистить корзину
        </button>
      ) : (
        <button
          onClick={() => navigate("/catalog")}
          className={styles.wrapper__catalogButton}
        >
          <SearchOutlined /> Перейти в каталог
        </button>
      )}
    </div>
  );
};

export default CartHeader;

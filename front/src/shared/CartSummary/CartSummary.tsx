import { useSelector } from "react-redux";
import styles from "./cartSummary.module.css";
import type { RootState } from "../../app/store/store";
import { useNavigate } from "react-router-dom";
import { CreditCardOutlined } from "@ant-design/icons";

type CartSummaryProps = {
  totalPrice: number;
  selectedBookId?: number;
};

const CartSummary = ({ totalPrice, selectedBookId }: CartSummaryProps) => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper__total}>
      <div className={styles.wrapper__summary}>
        <p>Итого:</p>
        <strong>{totalPrice.toLocaleString("ru-RU")} ₽</strong>
      </div>

      <div className={styles.wrapper__checkoutActions}>
        {orderNumber && <p>При новом заказе номер изменится</p>}

        <button
          className={styles.wrapper__checkout}
          onClick={() =>
            navigate("/checkout", {
              state: selectedBookId ? { selectedBookId } : null,
            })
          }
        >
          <CreditCardOutlined /> Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default CartSummary;

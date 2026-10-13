import { useDispatch, useSelector } from "react-redux";
import styles from "./cartSummary.module.css";
import type { RootState } from "../../app/store/store";
import { useNavigate } from "react-router-dom";
import { CreditCardOutlined } from "@ant-design/icons";
import { clearBuyNowBook } from "../../app/store/cartSlice";

const CartSummary = ({ totalPrice }) => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper__total}>
      <div className={styles.wrapper__summary}>
        <p>Итого:</p>
        <strong>{totalPrice.toLocaleString("ru-RU")} ₽</strong>
      </div>

      <div className={styles.wrapper__checkoutActions}>
        {orderNumber && (
          <p>При оформлении нового заказа вы получите новый номер заказа.</p>
        )}

        <button
          className={styles.wrapper__checkout}
          onClick={() => {
            dispatch(clearBuyNowBook());
            navigate("/checkout");
          }}
        >
          <CreditCardOutlined /> Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default CartSummary;

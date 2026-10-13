import styles from "./cart.module.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store/store";
import { booksInfo } from "../../data/books";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import CartSummary from "../../shared/CartSummary/CartSummary";
import CartHeader from "../../shared/CartHeader/CartHeader";
import CartItem from "../../shared/CartItem/CartItem";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../app/store/cartSlice";

const Cart = () => {
  const booksId = useSelector((state: RootState) => state.cart.books);
  const dispatch = useDispatch();

  const booksCart = booksId.map((item) => ({
    ...booksInfo.find((book) => book.id === item.id),
    quantity: item.quantity,
  }));

  const totalPrice = booksCart.reduce(
    (total, book) => total + book.bookPrice * book.quantity,
    0,
  );

  return (
    <div className={styles.wrapper}>
      <CartHeader booksCart={booksCart} onClear={() => dispatch(clearCart())} />

      <CartItem
        booksCart={booksCart}
        onDecrease={(id) => dispatch(decreaseQuantity(id))}
        onIncrease={(id) => dispatch(increaseQuantity(id))}
        onRemove={(id) => dispatch(removeFromCart(id))}
      />

      {booksCart.length > 0 ? (
        <CartSummary totalPrice={totalPrice} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={styles.wrapper__empty}
        >
          <ShoppingCartOutlined className={styles.wrapper__searchIcon} />

          <div className={styles.wrapper__catalogText}>
            <p>Корзина пуста</p>
            <p>Добавьте книги из каталога</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Cart;

import { motion } from "framer-motion";
import CartHeader from "../../shared/CartHeader/CartHeader";
import CartItem from "../../shared/CartItem/CartItem";
import CartSummary from "../../shared/CartSummary/CartSummary";
import styles from "./cartBuyNow.module.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store/store";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { booksInfo } from "../../data/books";
// import { useNavigate } from "react-router-dom";
import {
  clearBuyNowBook,
  decreaseBuyNowQuantity,
  increaseBuyNowQuantity,
} from "../../app/store/cartSlice";

const CartBuyNow = () => {
  const buyNowBook = useSelector((state: RootState) => state.cart.buyNowBook);
  //   const navigate = useNavigate();
  const dispatch = useDispatch();

  const booksCart = buyNowBook
    ? [
        {
          ...booksInfo.find((book) => book.id === buyNowBook.id),
          quantity: buyNowBook.quantity,
        },
      ]
    : [];

  console.log(buyNowBook, booksCart);

  return (
    <div className={styles.wrapper}>
      <CartHeader
        booksCart={booksCart}
        onClear={() => dispatch(clearBuyNowBook())}
      />
      {/* clearBuyNowBook */}
      <CartItem
        booksCart={booksCart}
        onDecrease={() => dispatch(decreaseBuyNowQuantity())}
        onIncrease={() => dispatch(increaseBuyNowQuantity())}
        onRemove={() => dispatch(clearBuyNowBook())}
      />

      {booksCart.length > 0 ? (
        // <CartSummary totalPrice={totalPrice} />
        <CartSummary totalPrice={123} />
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

export default CartBuyNow;

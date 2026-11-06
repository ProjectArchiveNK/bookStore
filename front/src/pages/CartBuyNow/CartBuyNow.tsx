import styles from "./cartBuyNow.module.css";
import { useParams } from "react-router-dom";
import { booksInfo } from "../../data/books";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store/store";
import CartHeader from "../../shared/CartHeader/CartHeader";
import CartItem from "../../shared/CartItem/CartItem";
import CartSummary from "../../shared/CartSummary/CartSummary.tsx";
import { motion } from "framer-motion";
import { ShoppingCartOutlined } from "@ant-design/icons";

const CartBuyNow = () => {
  const { bookId } = useParams();
  const books = useSelector((state: RootState) => state.cart.books);

  const booksCart = books
    .filter((item) => item.id === Number(bookId))
    .map((item) => ({
      ...booksInfo.find((book) => book.id === item.id)!,
      quantity: item.quantity,
      version: item.version,
    }));

  const totalPrice = booksCart.reduce(
    (total, book) =>
      total +
      (book.version === "printed" ? book.printPrice : book.bookPrice) *
        book.quantity,
    0,
  );

  return (
    <div className={styles.wrapper}>
      <CartHeader booksCart={booksCart} isBuyNow />

      <CartItem booksCart={booksCart} />

      {booksCart.length > 0 ? (
        <CartSummary totalPrice={totalPrice} selectedBookId={Number(bookId)} />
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

import styles from "./cartItem.module.css";
import { AnimatePresence, motion } from "framer-motion";
import { PlusOutlined, MinusOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const CartItem = ({ booksCart, onDecrease, onIncrease, onRemove }) => {
  const navigate = useNavigate();

  console.log("booksCart", booksCart);

  return (
    <>
      <AnimatePresence>
        {booksCart.map((book, index) => (
          <motion.div
            key={book.id}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: "100vw", transition: { duration: 0.3 } }}
            transition={{ duration: 1, delay: index * 0.1 }}
            className={styles.wrapper__book}
            onClick={() => navigate(`/books/${10}`)}
          >
            <div className={styles.wrapper__bookContent}>
              <img src={book.image} alt="book__foto" />

              <div className={styles.wrapper__info}>
                <h3>{book.bookName}</h3>
                <p>{book.bookAuthor}</p>
                <h4>{`${book.bookPrice.toLocaleString("ru-RU")} ₽ × ${book.quantity} = ${(book.bookPrice * book.quantity).toLocaleString("ru-RU")} ₽`}</h4>
              </div>
            </div>

            <div className={styles.wrapper__quantity}>
              <button
                className={styles.wrapper__quantityButton}
                onClick={(e) => {
                  e.stopPropagation();
                  onDecrease(book.id);
                }}
              >
                <MinusOutlined />
              </button>

              <span className={styles.wrapper__quantityValue}>
                {book.quantity}
              </span>

              <button
                className={styles.wrapper__quantityButton}
                onClick={(e) => {
                  e.stopPropagation();
                  onIncrease(book.id);
                }}
              >
                <PlusOutlined />
              </button>

              <button
                className={styles.wrapper__deleteButton}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(book.id);
                }}
              >
                <DeleteOutlined />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
};

export default CartItem;

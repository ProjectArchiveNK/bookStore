import styles from "./cartItem.module.css";
import { AnimatePresence, motion } from "framer-motion";
import { DeleteOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import {
  addToCart,
  changeVersion,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../app/store/cartSlice";
import { useDispatch } from "react-redux";
import BookFormat from "../BookFormat/BookFormat";
import QuantityControl from "../QuantityControl/QuantityControl";

const CartItem = ({ booksCart, showBuyButton = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <>
      <AnimatePresence>
        {booksCart.map((book, index) => {
          const unitPrice =
            book.version === "printed" ? book.printPrice : book.bookPrice;

          return (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: "100vw", transition: { duration: 0.3 } }}
              transition={{ duration: 1, delay: index * 0.1 }}
              onClick={() => navigate(`/books/${book.id}`)}
              className={styles.wrapper__book}
            >
              <div className={styles.wrapper__bookContent}>
                <img src={book.image} alt="book__foto" />

                <div className={styles.wrapper__info}>
                  <div className={styles.wrapper__bookTitle}>
                    <h3>{book.bookName}</h3>
                    <p>{book.bookAuthor}</p>
                  </div>

                  <p className={styles.wrapper__description}>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Doloremque in adipisci dicta voluptas molestiae iusto autem
                    voluptate, nemo quos nihil quam rerum, impedit ab sunt saepe
                    fugiat eligendi. Obcaecati, nostrum.
                  </p>

                  <div className={styles.wrapper__format}>
                    <BookFormat
                      version={book.version}
                      setVersion={(value) =>
                        dispatch(changeVersion({ id: book.id, version: value }))
                      }
                      printPrice={book.printPrice}
                      bookPrice={book.bookPrice}
                    />

                    {showBuyButton && (
                      <button
                        className={styles.wrapper__buyNow}
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(
                            addToCart({
                              id: Number(book.id),
                              version: book.version,
                            }),
                          );
                          navigate(`/buy-now/${book.id}`);
                        }}
                      >
                        <ThunderboltOutlined />
                        Купить сейчас
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className={styles.wrapper__quantity}>
                <button
                  className={styles.wrapper__deleteButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(removeFromCart(book.id));
                  }}
                >
                  <DeleteOutlined />
                </button>

                <div className={styles.wrapper__priceQuantity}>
                  {book.version === "printed" && (
                    <QuantityControl
                      quantity={book.quantity}
                      onIncrease={() => dispatch(increaseQuantity(book.id))}
                      onDecrease={() => dispatch(decreaseQuantity(book.id))}
                    />
                  )}

                  <h3>
                    {(unitPrice * book.quantity).toLocaleString("ru-RU")}₽
                  </h3>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </>
  );
};

export default CartItem;

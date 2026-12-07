import styles from "./cartItem.module.css";
import { AnimatePresence, motion } from "framer-motion";
import {
  DeleteOutlined,
  ShoppingCartOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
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
import { useMediaQuery } from "react-responsive";

const CartItem = ({ booksCart, showBuyButton = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isMobile = useMediaQuery({ maxWidth: 430 });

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
              <div className={styles.wrapper__bookPreview}>
                <div className={styles.wrapper__bookDetailsMob}>
                  <h3>{book.bookName}</h3>
                  <p>{book.bookAuthor}</p>
                </div>

                <img
                  src={book.image}
                  className={styles.wrapper__bookImage}
                  alt="book__foto"
                />
              </div>

              <div className={styles.wrapper__info}>
                <div className={styles.wrapper__bookTitle}>
                  <div className={styles.wrapper__bookDetails}>
                    <h3>{book.bookName}</h3>
                    <p>{book.bookAuthor}</p>
                  </div>

                  <h3 className={styles.wrapper__bookPrice}>
                    {(unitPrice * book.quantity).toLocaleString("ru-RU")} ₽
                  </h3>

                  <button
                    className={styles.wrapper__deleteButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch(removeFromCart(book.id));
                    }}
                  >
                    <DeleteOutlined />
                  </button>
                </div>

                <p className={styles.wrapper__description}>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Doloremque in adipisci dicta voluptas molestiae iusto autem
                  voluptate, nemo quos nihil quam rerum, impedit ab sunt saepe
                  fugiat eligendi. Obcaecati, nostrum.
                </p>

                <div className={styles.wrapper__format}>
                  <div className={styles.wrapper__formatContainer}>
                    <BookFormat
                      version={book.version}
                      setVersion={(value) =>
                        dispatch(changeVersion({ id: book.id, version: value }))
                      }
                      printPrice={book.printPrice}
                      bookPrice={book.bookPrice}
                      showIcons={!isMobile}
                    />
                  </div>

                  <div
                    className={styles.wrapper__actions}
                    style={{ gap: book.version === "printed" ? "10px" : "0px" }}
                  >
                    <div className={styles.wrapper__quantityContainer}>
                      {book.version === "printed" && (
                        <QuantityControl
                          quantity={book.quantity}
                          onIncrease={() => dispatch(increaseQuantity(book.id))}
                          onDecrease={() => dispatch(decreaseQuantity(book.id))}
                        />
                      )}
                    </div>

                    {showBuyButton ? (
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
                        <span className={styles.wrapper__buyNowText}>
                          Купить сейчас
                        </span>
                        <span className={styles.wrapper__buyNowShort}>
                          Купить
                        </span>
                      </button>
                    ) : (
                      <button
                        className={styles.wrapper__inCart}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/cart");
                        }}
                      >
                        <span className={styles.wrapper__inCartText}>
                          В корзине
                        </span>{" "}
                        <ShoppingCartOutlined />
                      </button>
                    )}
                  </div>

                  <div className={styles.wrapper__priceQuantity}>
                    {book.version === "printed" && (
                      <QuantityControl
                        quantity={book.quantity}
                        onIncrease={() => dispatch(increaseQuantity(book.id))}
                        onDecrease={() => dispatch(decreaseQuantity(book.id))}
                      />
                    )}

                    <h3 className={styles.wrapper__totalPrice}>
                      {(unitPrice * book.quantity).toLocaleString("ru-RU")} ₽
                    </h3>
                  </div>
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

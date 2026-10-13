import styles from "./bookDetails.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { booksInfo } from "../../data/books";
import {
  ShoppingCartOutlined,
  TagOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  setBuyNowBook,
} from "../../app/store/cartSlice";
import type { RootState } from "../../app/store/store";

const BookDetails = () => {
  const { id } = useParams();
  const books = useSelector((state: RootState) => state.cart.books);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const book = booksInfo.find((book) => book.id === Number(id));
  const isInCart = books.some((book) => book.id === Number(id));

  {
    /* сделать как в вб. то есть сделать кнпоки = - и сщетчик а справа кнопку на корщину а снизу кнопка купить только эту 1 книгу */
    /* сделать фотку меньше блок добавить в корзину и прочие кнопки + - и тд передвинуть вправо как в вб что бы получилось 3 части 1 часть это фотка 2 часть это текст автор 3 часть это блок с кнопками купить и тд и под блоком купить предлогать карточки с страницы главная и 3 часть должна быть видка даже при скроле как фотка*/
  }

  return (
    <>
      <div className={styles.wrapper}>
        <img src={book.image} className={styles.wrapper__image} />

        <div className={styles.wrapper__info}>
          <h1 className={styles.wrapper__title}>{book.bookName}</h1>

          <p className={styles.wrapper__author}>{book.bookAuthor}</p>

          <p className={styles.wrapper__description}>{book.description}</p>
          <p className={styles.wrapper__description}>{book.description}</p>
          <p className={styles.wrapper__description}>{book.description}</p>
          <p className={styles.wrapper__description}>{book.description}</p>
          <p className={styles.wrapper__description}>{book.description}</p>
        </div>

        <div className={styles.wrapper__sidebar}>
          <strong className={styles.wrapper__price}>
            <TagOutlined />
            {book.bookPrice.toLocaleString("ru-RU")} ₽
          </strong>

          {isInCart ? (
            <div className={styles.wrapper__actions}>
              <div className={styles.wrapper__quantity}>
                <button onClick={() => dispatch(decreaseQuantity(Number(id)))}>
                  -
                </button>
                <strong>
                  {books.find((book) => book.id === Number(id))?.quantity}
                </strong>
                <button onClick={() => dispatch(increaseQuantity(Number(id)))}>
                  +
                </button>
              </div>

              <button
                className={styles.wrapper__inCart}
                onClick={() => navigate("/cart")}
              >
                В корзине <ShoppingCartOutlined />
              </button>
            </div>
          ) : (
            <>
              <button
                className={styles.wrapper__cart}
                onClick={() => dispatch(addToCart(Number(id)))}
              >
                <ShoppingCartOutlined /> Добавить в корзину
              </button>
            </>
          )}
          <button
            className={styles.wrapper__buyNow}
            onClick={() => {
              dispatch(setBuyNowBook(Number(id)));
              navigate("/buy-now");
            }}
          >
            <ThunderboltOutlined />
            Купить сейчас
          </button>
        </div>
      </div>
    </>
  );
};

export default BookDetails;

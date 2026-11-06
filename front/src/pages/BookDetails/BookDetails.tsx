import styles from "./bookDetails.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { booksInfo } from "../../data/books";
import { ShoppingCartOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  changeVersion,
  decreaseQuantity,
  increaseQuantity,
} from "../../app/store/cartSlice";
import type { RootState } from "../../app/store/store";
import BookFormat from "../../shared/BookFormat/BookFormat";
import { useState } from "react";
import QuantityControl from "../../shared/QuantityControl/QuantityControl";

const BookDetails = () => {
  const { id } = useParams();
  const books = useSelector((state: RootState) => state.cart.books);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedVersion, setSelectedVersion] = useState("electronic");

  const cartBook = books.find((book) => book.id === Number(id));
  const version = cartBook?.version ?? selectedVersion;

  const setVersion = (value) => {
    setSelectedVersion(value);

    if (cartBook) {
      dispatch(changeVersion({ id: Number(id), version: value }));
    }
  };

  const book = booksInfo.find((book) => book.id === Number(id));
  const isInCart = books.some((book) => book.id === Number(id));
  const price = version === "printed" ? book.printPrice : book.bookPrice;
  const quantity = books.find((book) => book.id === Number(id))?.quantity;

  return (
    <>
      <div className={styles.wrapper}>
        <img src={book.image} className={styles.wrapper__image} />

        <div className={styles.wrapper__info}>
          <h1 className={styles.wrapper__title}>{book.bookName}</h1>

          <p className={styles.wrapper__author}>{book.bookAuthor}</p>

          <p className={styles.wrapper__description}>{book.description}</p>
        </div>

        <div className={styles.wrapper__sidebar}>
          <BookFormat
            version={version}
            setVersion={setVersion}
            printPrice={book.printPrice}
            bookPrice={book.bookPrice}
          />

          <div className={styles.wrapper__boxPrice}>
            {version === "printed" && isInCart ? (
              <QuantityControl
                quantity={quantity}
                onIncrease={() => dispatch(increaseQuantity(Number(id)))}
                onDecrease={() => dispatch(decreaseQuantity(Number(id)))}
              />
            ) : (
              <p>За 1 шт.</p>
            )}

            <strong className={styles.wrapper__price}>
              {(price * (quantity ?? 1)).toLocaleString("ru-RU")} ₽
            </strong>
          </div>

          <button
            className={styles.wrapper__buyNow}
            onClick={() => {
              dispatch(addToCart({ id: Number(id), version }));
              navigate(`/buy-now/${book.id}`);
            }}
          >
            <ThunderboltOutlined />
            Купить сейчас
          </button>

          {isInCart ? (
            <button
              className={styles.wrapper__inCart}
              onClick={() => navigate("/cart")}
            >
              В корзине <ShoppingCartOutlined />
            </button>
          ) : (
            <button
              className={styles.wrapper__cart}
              onClick={() => dispatch(addToCart({ id: Number(id), version }))}
            >
              <ShoppingCartOutlined /> Добавить в корзину
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default BookDetails;

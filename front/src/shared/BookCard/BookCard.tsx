import styles from "./bookCard.module.css";
import { Card } from "antd";
import {
  ShoppingCartOutlined,
  ThunderboltOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  changeVersion,
  decreaseQuantity,
  increaseQuantity,
} from "../../app/store/cartSlice";
import type { RootState } from "../../app/store/store";
import BookFormat from "../BookFormat/BookFormat";
import { useState } from "react";
import QuantityControl from "../QuantityControl/QuantityControl";

type BookCardProps = {
  id: number;
  image: string;
  bookName: string;
  bookAuthor: string;
  bookPrice: number;
  printPrice: number;
  delay: number;
};

const BookCard = ({
  id,
  image,
  bookAuthor,
  bookPrice,
  printPrice,
  bookName,
  delay,
}: BookCardProps) => {
  const books = useSelector((state: RootState) => state.cart.books);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartBook = books.find((book) => book.id === id);
  const [selectedVersion, setSelectedVersion] = useState("electronic");
  const version = cartBook?.version ?? selectedVersion;

  const setVersion = (value) => {
    setSelectedVersion(value);

    if (cartBook) {
      dispatch(changeVersion({ id, version: value }));
    }
  };

  return (
    <>
      <Card
        className={styles.card}
        style={{ animationDelay: `${delay}ms` }}
        onClick={() => navigate(`/books/${id}`)}
        cover={
          <div>
            <img src={image} alt="Книга" className={styles.card_foto} />
          </div>
        }
      >
        <div className={styles.card__content}>
          <h3>{bookName}</h3>

          <p className={styles.card__author}>{bookAuthor}</p>

          <BookFormat
            version={version}
            setVersion={setVersion}
            printPrice={printPrice}
            bookPrice={bookPrice}
            showIcons={false}
          />

          <div className={styles.card__actions}>
            {!cartBook && (
              <button
                className={styles.card__buy}
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(addToCart({ id: Number(id), version }));
                }}
              >
                <p style={{ fontSize: "22px" }}>
                  <ShoppingCartOutlined />
                </p>

                <p style={{ fontSize: "16px" }} className={styles.buyText}>
                  В корзину
                </p>
              </button>
            )}

            {cartBook && version === "electronic" && (
              <button className={styles.card__added}>
                <p>
                  <CheckOutlined />
                </p>

                <p className={styles.addedText}>Добавлено!</p>
              </button>
            )}

            {cartBook && version === "printed" && (
              <QuantityControl
                quantity={cartBook.quantity}
                onIncrease={() => dispatch(increaseQuantity(id))}
                onDecrease={() => dispatch(decreaseQuantity(id))}
              />
            )}

            <button
              className={styles.card__buyNow}
              onClick={(e) => {
                e.stopPropagation();
                dispatch(addToCart({ id: Number(id), version }));
                navigate(`/buy-now/${id}`);
              }}
            >
              <ThunderboltOutlined />
            </button>
          </div>
        </div>
      </Card>
    </>
  );
};

export default BookCard;

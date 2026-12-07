import { useState } from "react";
import { ShoppingCartOutlined, ThunderboltOutlined } from "@ant-design/icons";
import styles from "./sidebar.module.css";
import BookFormat from "../../../../shared/BookFormat/BookFormat";
import QuantityControl from "../../../../shared/QuantityControl/QuantityControl";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../app/store/store";
import {
  addToCart,
  changeVersion,
  decreaseQuantity,
  increaseQuantity,
} from "../../../../app/store/cartSlice";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ book, id }) => {
  const books = useSelector((state: RootState) => state.cart.books);
  const [selectedVersion, setSelectedVersion] = useState("electronic");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartBook = books.find((book) => book.id === Number(id));
  const version = cartBook?.version ?? selectedVersion;

  const setVersion = (value) => {
    setSelectedVersion(value);

    if (cartBook) {
      dispatch(changeVersion({ id: Number(id), version: value }));
    }
  };

  const isInCart = books.some((book) => book.id === Number(id));
  const price = version === "printed" ? book.printPrice : book.bookPrice;
  const quantity = books.find((book) => book.id === Number(id))?.quantity;

  return (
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
  );
};

export default Sidebar;

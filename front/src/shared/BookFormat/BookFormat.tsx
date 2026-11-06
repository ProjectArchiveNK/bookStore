import styles from "./bookFormat.module.css";
import { MobileOutlined, ReadOutlined } from "@ant-design/icons";

const BookFormat = ({
  version,
  setVersion,
  printPrice,
  bookPrice,
  showIcons = true,
}) => {
  return (
    <div className={styles.format} onClick={(e) => e.stopPropagation()}>
      <button
        className={`${styles.format__btn} ${version === "electronic" ? styles.format__btnActive : ""}`}
        onClick={() => setVersion("electronic")}
      >
        <MobileOutlined />

        <div className={styles.format__info}>
          {showIcons && <strong>Электронная</strong>}
          <p>{bookPrice.toLocaleString("ru-RU")} ₽</p>
        </div>
      </button>

      <button
        className={`${styles.format__btn} ${version === "printed" ? styles.format__btnActive : ""}`}
        onClick={() => setVersion("printed")}
      >
        <ReadOutlined />

        <div className={styles.format__info}>
          {showIcons && <strong>Печатная</strong>}
          <p>{printPrice.toLocaleString("ru-RU")} ₽</p>
        </div>
      </button>
    </div>
  );
};

export default BookFormat;

import styles from "./bookFormat.module.css";
import { MobileOutlined, ReadOutlined } from "@ant-design/icons";

const BookFormat = ({
  version,
  setVersion,
  printPrice,
  bookPrice,
  showIcons = true,
  hideIconsOnMobile = false,
}) => {
  return (
    <div className={styles.format} onClick={(e) => e.stopPropagation()}>
      <button
        className={`${styles.format__btn} ${version === "electronic" ? styles.format__btnActive : ""}`}
        onClick={() => setVersion("electronic")}
      >
        <MobileOutlined
          className={
            hideIconsOnMobile ? styles.hideOnMobile : styles.format__icon
          }
        />

        <div className={styles.format__info}>
          {showIcons && <strong>Электронная</strong>}

          <p
            className={
              hideIconsOnMobile ? styles.format__price : styles.format__default
            }
          >
            {bookPrice.toLocaleString("ru-RU")} ₽
          </p>
        </div>
      </button>

      <button
        className={`${styles.format__btn} ${version === "printed" ? styles.format__btnActive : ""}`}
        onClick={() => setVersion("printed")}
      >
        <ReadOutlined
          className={
            hideIconsOnMobile ? styles.hideOnMobile : styles.format__icon
          }
        />

        <div className={styles.format__info}>
          {showIcons && <strong>Печатная</strong>}

          <p
            className={
              hideIconsOnMobile ? styles.format__price : styles.format__default
            }
          >
            {printPrice.toLocaleString("ru-RU")} ₽
          </p>
        </div>
      </button>
    </div>
  );
};

export default BookFormat;

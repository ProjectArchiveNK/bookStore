import styles from "./footer.module.css";
import { Link } from "react-router-dom";
// import { PhoneOutlined, MailOutlined, SendOutlined } from "@ant-design/icons";
import {
  BookOutlined,
  MailOutlined,
  PhoneOutlined,
  SearchOutlined,
  SendOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";

const Footer = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.column}>
        <h3>BookStore</h3>

        <p>Лучший выбор книг для каждого читателя.</p>
        <p>Новинки, бестселлеры и классика в одном месте.</p>
        <p>Удобный поиск и простой заказ книг.</p>
      </div>

      <div className={styles.column}>
        <h4>Контакты</h4>

        <div className={styles.contactItem}>
          <PhoneOutlined />
          <p>+7 (931) 340-93-97</p>
        </div>

        <div className={styles.contactItem}>
          <MailOutlined />
          <p>projectarchivenk@gmail.com</p>
        </div>

        <div className={styles.telegram}>
          <SendOutlined />
          <button
            onClick={() => window.open("https://t.me/nikita_kytilov", "_blank")}
          >
            Telegram
          </button>
        </div>
      </div>

      <div className={styles.columnNav}>
        <h4>Навигация</h4>

        <div className={styles.columnNavIcons}>
          <Link to="/" className={styles.columnIcon}>
            <BookOutlined />
          </Link>

          <Link to="/catalog" className={styles.columnIcon}>
            <SearchOutlined />
          </Link>

          <Link to="/cart" className={styles.columnIcon}>
            <ShoppingCartOutlined />
          </Link>
        </div>

        {/* <Link to="/profile" className={styles.columnIcon}>
          <UserOutlined />
        </Link> */}

        <Link to="/" className={styles.columnLink}>
          Главная
        </Link>
        <Link to="/catalog" className={styles.columnLink}>
          Каталог
        </Link>
        <Link to="/cart" className={styles.columnLink}>
          Корзина
        </Link>
        {/* <Link to="/profile">Личный кабинет</Link> */}
      </div>
    </div>
  );
};

export default Footer;

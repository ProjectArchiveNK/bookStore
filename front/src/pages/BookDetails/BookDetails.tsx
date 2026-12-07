import styles from "./bookDetails.module.css";
import { useParams } from "react-router-dom";
import { booksInfo } from "../../data/books";
import Sidebar from "./components/sidebar/sidebar";

const BookDetails = () => {
  const { id } = useParams();

  const book = booksInfo.find((book) => book.id === Number(id));

  return (
    <div className={styles.wrapper}>
      <div className={styles.wrapper__image}>
        <img src={book.image} />
      </div>

      <div className={styles.wrapper__info}>
        <h1 className={styles.wrapper__title}>{book.bookName}</h1>

        <p className={styles.wrapper__author}>{book.bookAuthor}</p>

        <p className={styles.wrapper__description}>{book.description}</p>

        <div className={styles.wrapper__sidebarMobile}>
          <Sidebar book={book} id={id} />
        </div>
      </div>

      <div className={styles.wrapper__sidebarDesktop}>
        <Sidebar book={book} id={id} />
      </div>
    </div>
  );
};

export default BookDetails;

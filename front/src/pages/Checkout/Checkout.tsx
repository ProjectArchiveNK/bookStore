import styles from "./checkout.module.css";
import { useState } from "react";
import { Steps } from "antd";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store/store";
import { booksInfo } from "../../data/books";
import ContactStep from "./components/ContactStep";
import ConfirmationStep from "./components/ConfirmationStep";
import OrderNumberStep from "./components/OrderNumberStep";
import { sendOrder } from "./services/orderService";
import { generateOrderNumber } from "./generateOrderNumber";
import {
  clearCart,
  removeFromCart,
  setOrderNumber,
} from "../../app/store/cartSlice";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {
  const booksId = useSelector((state: RootState) => state.cart.books);
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();

  const selectedBookId = state?.selectedBookId ?? null;

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telegram: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const booksCart = booksId.map((item) => ({
    ...booksInfo.find((book) => book.id === item.id),
    quantity: item.quantity,
    version: item.version,
  }));

  const checkoutBooks = selectedBookId
    ? booksCart.filter((book) => book.id === selectedBookId)
    : booksCart;

  const totalPrice = checkoutBooks.reduce(
    (total, book) =>
      total +
      (book.version === "printed" ? book.printPrice : book.bookPrice) *
        book.quantity,
    0,
  );

  const getBookPrice = (book) =>
    book.version === "printed" ? book.printPrice : book.bookPrice;

  const handleSubmit = async () => {
    setIsLoading(true);

    const order = checkoutBooks
      .map(
        (book) =>
          `${book.bookName} — ${book.bookAuthor}\n${book.version === "printed" ? "Печатная" : "Электронная"} версия\n${book.quantity} шт. × ${getBookPrice(book).toLocaleString("ru-RU")} ₽ = ${(getBookPrice(book) * book.quantity).toLocaleString("ru-RU")} ₽`,
      )
      .join("\n\n");

    const authorsOrders = checkoutBooks.reduce(
      (acc, book) => {
        const email = book.emailAuthor;

        if (!acc[email]) {
          acc[email] = [];
        }

        acc[email].push(book);

        return acc;
      },
      {} as Record<string, typeof checkoutBooks>,
    );

    try {
      await sendOrder({
        emailAuthor: "projectarchivenk@gmail.com",
        name: formData.name,
        email: formData.email,
        emailCustomer: formData.email,
        telegram: formData.telegram,
        order,
        orderNumber,
        total: totalPrice.toLocaleString("ru-RU"),
      });

      for (const [emailAuthor, books] of Object.entries(authorsOrders)) {
        const order = books
          .map(
            (book) =>
              `${book.bookName} — ${book.bookAuthor}\n${book.version === "printed" ? "Печатная" : "Электронная"} версия\n${book.quantity} шт. × ${getBookPrice(book).toLocaleString("ru-RU")} ₽ = ${(getBookPrice(book) * book.quantity).toLocaleString("ru-RU")} ₽`,
          )
          .join("\n\n");

        const total = books.reduce(
          (sum, book) => sum + getBookPrice(book) * book.quantity,
          0,
        );

        await sendOrder({
          emailAuthor,
          name: formData.name,
          email: formData.email,
          emailCustomer: "",
          telegram: formData.telegram,
          order,
          orderNumber,
          total: total.toLocaleString("ru-RU"),
        });
      }

      if (selectedBookId) {
        dispatch(removeFromCart(selectedBookId));
      } else {
        dispatch(clearCart());
      }

      navigate("/cart");
    } catch (error) {
      console.error("Ошибка отправки:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.steps}>
        <Steps
          current={step}
          items={[
            {
              title: "Контакты",
            },
            {
              title: "Подтверждение",
            },
            {
              title: "Номер заказа",
            },
          ]}
        />
      </div>

      {/* <h1>{orderNumber}</h1>
      <button onClick={() => setStep(0)}>Step 1</button>
      <button onClick={() => setStep(1)}>Step 2</button>
      <button onClick={() => setStep(2)}>Step 3</button> */}

      <div className={styles.card}>
        {step === 0 && (
          <ContactStep
            formData={formData}
            setFormData={setFormData}
            onNext={() => setStep(1)}
          />
        )}

        {step === 1 && (
          <ConfirmationStep
            formData={formData}
            booksCart={checkoutBooks}
            totalPrice={totalPrice}
            onBack={() => setStep(0)}
            onNext={() => {
              dispatch(setOrderNumber(generateOrderNumber()));
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <OrderNumberStep
            orderNumber={orderNumber}
            isLoading={isLoading}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
};

export default Checkout;

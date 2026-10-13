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
import { clearCart, setOrderNumber } from "../../app/store/cartSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const booksId = useSelector((state: RootState) => state.cart.books);
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);
  const buyNowBook = useSelector((state: RootState) => state.cart.buyNowBook);
  console.log("Checkout Checkout - ", buyNowBook);

  const dispatch = useDispatch();
  const navigate = useNavigate();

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
  }));

  const totalPrice = booksCart.reduce(
    (total, book) => total + book.bookPrice * book.quantity,
    0,
  );

  const handleSubmit = async () => {
    setIsLoading(true);

    const order = booksCart
      .map(
        (book) =>
          `${book.bookName} — ${book.bookAuthor}\n${book.quantity} шт. × ${book.bookPrice.toLocaleString("ru-RU")} ₽ = ${(book.bookPrice * book.quantity).toLocaleString("ru-RU")} ₽`,
      )
      .join("\n\n");

    try {
      await sendOrder({
        name: formData.name,
        email: formData.email,
        telegram: formData.telegram,
        order,
        orderNumber,
        total: totalPrice.toLocaleString("ru-RU"),
      });
      window.open(`https://t.me/nikita_kytilov `, "_blank");
    } catch (error) {
      console.error("Ошибка отправки:", error);
    } finally {
      setIsLoading(false);
      dispatch(clearCart());
      navigate("/cart");
    }
  };

  // разные почты в зависимости от автора

  // не понятно что карточка добовляется в карзину
  // анимация ! должна появляться каждый раз при нажатии на "далее" в 2 окне оформления
  // при повторном оформлении показывать текст что код обновиться

  // в футор добавить контакты
  // когда будут заказы от разных авторов и будут ссылки на разные тг че делать если в заказе 2 книги от 2 разных авторов?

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

      <h1>{orderNumber}</h1>
      <button onClick={() => setStep(0)}>Step 1</button>
      <button onClick={() => setStep(1)}>Step 2</button>
      <button onClick={() => setStep(2)}>Step 3</button>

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
            booksCart={booksCart}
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

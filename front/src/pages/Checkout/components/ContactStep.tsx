import { Form, Input } from "antd";
import styles from "../checkout.module.css";
import { ArrowRightOutlined } from "@ant-design/icons";

const ContactStep = ({ formData, setFormData, onNext }) => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    setFormData(values);
    onNext();
  };

  return (
    <div className={styles.content}>
      <h3>Контакты</h3>

      <Form
        form={form}
        layout="vertical"
        initialValues={formData}
        onFinish={handleFinish}
      >
        <Form.Item
          label="Ваше имя:"
          required={false}
          name="name"
          rules={[
            {
              required: true,
              message: "Введите имя",
            },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (value.trim() !== value) {
                  return Promise.reject("Уберите пробелы в начале или конце");
                }

                if (value.length < 2) {
                  return Promise.reject(
                    "Имя должно содержать минимум 2 символа",
                  );
                }

                if (value.length > 50) {
                  return Promise.reject(
                    "Имя должно содержать максимум 50 символов",
                  );
                }

                if (!/[А-Яа-яЁёA-Za-z]/.test(value)) {
                  return Promise.reject("Введите корректное имя");
                }

                if (!/^[А-Яа-яЁёA-Za-z\s-]+$/.test(value)) {
                  return Promise.reject(
                    "Имя может содержать только русские/латинские буквы, пробел и дефис",
                  );
                }

                return Promise.resolve();
              },
            },
          ]}
        >
          <Input className={styles.pole} placeholder="Введите имя" />
        </Form.Item>

        <Form.Item
          label="Email:"
          required={false}
          name="email"
          rules={[
            {
              required: true,
              message: "Введите email",
            },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (value.trim() !== value) {
                  return Promise.reject("Уберите пробелы в начале или конце");
                }

                if (/\s/.test(value)) {
                  return Promise.reject("Email не должен содержать пробелы");
                }

                const parts = value.split("@");

                if (parts.length === 1) {
                  return Promise.reject("Добавьте @");
                }

                if (parts.length > 2) {
                  return Promise.reject("Email должен содержать только один @");
                }

                const [local, domain] = parts;

                if (!local) {
                  return Promise.reject("Введите имя почты перед @");
                }

                if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) {
                  return Promise.reject(
                    "До @ допускаются только латинские символы",
                  );
                }

                if (!domain) {
                  return Promise.reject("Введите домен после @");
                }

                if (!domain.includes(".")) {
                  return Promise.reject(
                    "Добавьте домен, например .com или .ru",
                  );
                }

                if (domain.startsWith(".") || domain.endsWith(".")) {
                  return Promise.reject("Домен указан некорректно");
                }

                if (domain.includes("..")) {
                  return Promise.reject(
                    "В домене не должно быть двух точек подряд",
                  );
                }

                if (!/^[A-Za-z0-9.-]+$/.test(domain)) {
                  return Promise.reject(
                    "Домен может содержать только латинские буквы, цифры, точки и дефис",
                  );
                }

                if (!/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(domain)) {
                  return Promise.reject("Введите корректный домен");
                }

                return Promise.resolve();
              },
            },
          ]}
        >
          <Input className={styles.pole} placeholder="example@mail.com" />
        </Form.Item>

        <Form.Item
          label="Telegram:"
          required={false}
          name="telegram"
          rules={[
            {
              required: true,
              message: "Введите Telegram",
            },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (!value.startsWith("@")) {
                  return Promise.reject("Добавьте @ в начале");
                }

                const username = value.slice(1);

                if (!username) {
                  return Promise.reject("Введите имя пользователя после @");
                }

                if (username.length < 3) {
                  return Promise.reject("Минимум 3 символа после @");
                }

                if (username.length > 32) {
                  return Promise.reject("Максимум 32 символа после @");
                }

                if (!/^[A-Za-z0-9_]+$/.test(username)) {
                  return Promise.reject(
                    "Используйте только латинские буквы, цифры и _",
                  );
                }

                return Promise.resolve();
              },
            },
          ]}
        >
          <Input className={styles.pole} placeholder="@username" />
        </Form.Item>

        <button type="submit" className={`${styles.next} ${styles.button}`}>
          Далее
          <ArrowRightOutlined />
        </button>
      </Form>
    </div>
  );
};

export default ContactStep;

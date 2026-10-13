import emailjs from "@emailjs/browser";

export const sendOrder = async ({
  name,
  email,
  telegram,
  order,
  orderNumber,
  total,
}: {
  name: string;
  email: string;
  telegram: string;
  order: string;
  orderNumber: string;
  total: string;
}) => {
  return emailjs.send(
    "service_5g7l4g6",
    "template_983djyy",
    {
      name,
      email,
      telegram,
      order,
      orderNumber,
      promo: "Зеркало 2026",
      total,
      date: new Date().toLocaleString("ru-RU"),
    },
    "Gsfwy7qYAKT4ubZPY",
  );
};

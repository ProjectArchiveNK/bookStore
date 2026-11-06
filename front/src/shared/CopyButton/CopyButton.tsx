import styles from "./copyButton.module.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store/store";
import { CopyOutlined, CheckOutlined } from "@ant-design/icons";

const CopyButton = () => {
  const orderNumber = useSelector((state: RootState) => state.cart.orderNumber);

  const [copied, setCopied] = useState(false);

  return (
    <button
      className={styles.copyButton}
      onClick={async () => {
        await navigator.clipboard.writeText(orderNumber);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      <p className={styles.wrapper__copyText}>
        {copied ? "Скопировано!" : "Скопировать"}
      </p>

      {copied ? (
        <CheckOutlined className={styles.wrapper__copiedIcon} />
      ) : (
        <CopyOutlined />
      )}
    </button>
  );
};

export default CopyButton;

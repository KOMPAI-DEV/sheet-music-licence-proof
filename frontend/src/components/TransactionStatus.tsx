import type { TxStatus } from "../models/TxStatus";
import { EXPLORER_URL } from "../config";

type TransactionStatusProps = {
  status: TxStatus;
  message: string;
  txHash: string;
};

export const TransactionStatus = ({ status, message, txHash }: TransactionStatusProps) => {
  if (status === "idle") return null;
  return (
    <p className={status}>
      {message}{" "}
      {txHash && (
        <a href={`${EXPLORER_URL}/tx/${txHash}`} target="_blank" rel="noreferrer">
          View transaction
        </a>
      )}
    </p>
  );
};

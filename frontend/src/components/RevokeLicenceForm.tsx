import { useState } from "react";
import type { TxStatus } from "../models/TxStatus";
import { TransactionStatus } from "./TransactionStatus";
import { revokeLicence } from "../services/licenceService";
import { getErrorMessage } from "../services/errorMessages";

export const RevokeLicenceForm = () => {
  const [licenceId, setLicenceId] = useState("");
  const [status, setStatus] = useState<TxStatus>("idle");
  const [message, setMessage] = useState("");
  const [txHash, setTxHash] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTxHash("");
    const id = Number(licenceId);
    if (!Number.isSafeInteger(id) || id < 1) {
      setStatus("failed");
      setMessage("Enter a whole number greater than 0.");
      return;
    }
    setStatus("pending");
    setMessage("Confirm in MetaMask and wait for the transaction…");
    try {
      const hash = await revokeLicence(id);
      setStatus("confirmed");
      setMessage(`Licence #${id} revoked.`);
      setTxHash(hash);
      setLicenceId("");
    } catch (err) {
      setStatus("failed");
      setMessage(getErrorMessage(err));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="revoke-licence-id">Licence number</label>
        <input
          id="revoke-licence-id"
          type="text"
          inputMode="numeric"
          value={licenceId}
          onChange={(e) => setLicenceId(e.target.value)}
        />
        <button type="submit" disabled={status === "pending"}>
          Revoke licence
        </button>
      </form>
      <TransactionStatus status={status} message={message} txHash={txHash} />
    </>
  );
};

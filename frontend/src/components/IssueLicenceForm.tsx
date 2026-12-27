import { useState } from "react";
import { isAddress } from "ethers";
import type { TxStatus } from "../models/TxStatus";
import { TransactionStatus } from "./TransactionStatus";
import { issueLicence } from "../services/licenceService";
import { getErrorMessage } from "../services/errorMessages";

export const IssueLicenceForm = () => {
  const [formData, setFormData] = useState({ holder: "", workId: "", students: "" });
  const [status, setStatus] = useState<TxStatus>("idle");
  const [message, setMessage] = useState("");
  const [txHash, setTxHash] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTxHash("");
    const holder = formData.holder.trim();
    const workId = Number(formData.workId);
    const students = Number(formData.students);
    if (!isAddress(holder)) {
      setStatus("failed");
      setMessage("Enter a valid wallet address.");
      return;
    }
    if (!Number.isSafeInteger(workId) || workId < 1 || !Number.isSafeInteger(students) || students < 1) {
      setStatus("failed");
      setMessage("Work ID and number of students must be whole numbers greater than 0.");
      return;
    }
    setStatus("pending");
    setMessage("Confirm in MetaMask and wait for the transaction…");
    try {
      const result = await issueLicence(holder, workId, students);
      setStatus("confirmed");
      setMessage(`Licence #${result.licenceId} issued.`);
      setTxHash(result.txHash);
      setFormData({ holder: "", workId: "", students: "" });
    } catch (err) {
      setStatus("failed");
      setMessage(getErrorMessage(err));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="issue-holder">School wallet address</label>
        <input id="issue-holder" type="text" name="holder" value={formData.holder} onChange={handleChange} />
        <label htmlFor="issue-work-id">Work ID</label>
        <input id="issue-work-id" type="text" inputMode="numeric" name="workId" value={formData.workId} onChange={handleChange} />
        <label htmlFor="issue-students">Number of students</label>
        <input id="issue-students" type="text" inputMode="numeric" name="students" value={formData.students} onChange={handleChange} />
        <button type="submit" disabled={status === "pending"}>
          Issue licence
        </button>
      </form>
      <TransactionStatus status={status} message={message} txHash={txHash} />
    </>
  );
};

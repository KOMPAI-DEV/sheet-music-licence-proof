import { useState } from "react";
import type { Licence } from "../models/Licence";
import { LicenceDetails } from "./LicenceDetails";
import { getLicence } from "../services/licenceService";
import { getErrorMessage } from "../services/errorMessages";

export const CheckLicence = () => {
  const [licenceId, setLicenceId] = useState("");
  const [licence, setLicence] = useState<Licence | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLicence(null);
    const id = Number(licenceId);
    if (!Number.isSafeInteger(id) || id < 1) {
      setError("Enter a whole number greater than 0.");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      setLicence(await getLicence(id));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="check-licence-id">Licence number</label>
        <input
          id="check-licence-id"
          type="text"
          inputMode="numeric"
          value={licenceId}
          onChange={(e) => setLicenceId(e.target.value)}
        />
        <button type="submit" disabled={isLoading}>
          Check
        </button>
      </form>
      {isLoading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {licence && <LicenceDetails licence={licence} />}
    </>
  );
};

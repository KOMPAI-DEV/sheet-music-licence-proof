import { useEffect, useState } from "react";
import type { Licence } from "../models/Licence";
import { LicenceDetails } from "./LicenceDetails";
import { getLicencesOf } from "../services/licenceService";
import { getErrorMessage } from "../services/errorMessages";

type MyLicencesProps = {
  account: string;
};

export const MyLicences = ({ account }: MyLicencesProps) => {
  const [licences, setLicences] = useState<Licence[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLicences = async () => {
      try {
        setLicences(await getLicencesOf(account));
      } catch (e) {
        setError(getErrorMessage(e));
      } finally {
        setIsLoading(false);
      }
    };
    loadLicences();
  }, [account]);

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p className="error">{error}</p>;
  if (licences.length === 0) return <p>No licences for this wallet</p>;

  return (
    <ul className="licence-list">
      {licences.map((licence) => (
        <li key={licence.licenceId}>
          <LicenceDetails licence={licence} />
        </li>
      ))}
    </ul>
  );
};

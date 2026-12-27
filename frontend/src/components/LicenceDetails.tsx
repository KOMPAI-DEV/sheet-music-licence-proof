import type { Licence } from "../models/Licence";

type LicenceDetailsProps = {
  licence: Licence;
};

export const LicenceDetails = ({ licence }: LicenceDetailsProps) => {
  if (licence.status === "NotFound") {
    return <p className="status not-found">Not found</p>;
  }
  return (
    <dl className="licence">
      <dt>Licence</dt>
      <dd>#{licence.licenceId}</dd>
      <dt>Status</dt>
      <dd className={licence.status === "Valid" ? "status valid" : "status revoked"}>{licence.status}</dd>
      <dt>Work ID</dt>
      <dd>{licence.workId}</dd>
      <dt>Holder</dt>
      <dd>{licence.holder}</dd>
      <dt>Students</dt>
      <dd>{licence.students}</dd>
      <dt>Issued</dt>
      <dd>{licence.issuedAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</dd>
    </dl>
  );
};

export type LicenceStatus = "NotFound" | "Valid" | "Revoked";

export type Licence = {
  licenceId: number;
  workId: number;
  holder: string;
  students: number;
  issuedAt: Date;
  status: LicenceStatus;
};

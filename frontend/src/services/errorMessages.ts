import { Interface, isError } from "ethers";
import { CONTRACT_ABI } from "../config";

const CONTRACT_ERRORS: Record<string, string> = {
  InvalidHolder: "The holder address is not valid.",
  InvalidWorkId: "Work ID must be greater than 0.",
  InvalidStudentCount: "Number of students must be greater than 0.",
  LicenceNotFound: "This licence does not exist.",
  LicenceAlreadyRevoked: "This licence is already revoked.",
  OwnableUnauthorizedAccount: "Only the publisher can do this.",
};

const contractInterface = new Interface(CONTRACT_ABI);

export const getErrorMessage = (e: unknown): string => {
  if (isError(e, "ACTION_REJECTED")) return "You rejected the request in MetaMask.";
  if (isError(e, "INSUFFICIENT_FUNDS")) return "Not enough test ETH to pay for gas.";
  if (isError(e, "CALL_EXCEPTION") && e.data) {
    const name = contractInterface.parseError(e.data)?.name ?? "";
    return CONTRACT_ERRORS[name] ?? "The contract rejected the request.";
  }
  if (e instanceof Error && !("code" in e)) return e.message;
  return "Something went wrong. Please try again.";
};

import { useState } from "react";
import { ConnectWallet } from "./components/ConnectWallet";
import { CheckLicence } from "./components/CheckLicence";
import { connectWallet } from "./services/licenceService";
import { getErrorMessage } from "./services/errorMessages";

export const App = () => {
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");

  const handleConnect = async () => {
    try {
      setAccount(await connectWallet());
      setError("");
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  return (
    <>
      <header>
        <h1>Sheet Music Licence Proof</h1>
        <ConnectWallet account={account} connect={handleConnect} />
      </header>
      {error && <p className="error">{error}</p>}
      <p className="hint">Changed account or network in MetaMask? Reload the page and connect again.</p>
      <main>
        <section>
          <h2>Check a licence</h2>
          <CheckLicence />
        </section>
        <section>
          <h2>Publisher</h2>
        </section>
        <section>
          <h2>My licences</h2>
        </section>
      </main>
    </>
  );
};

import { useState } from "react";
import { ConnectWallet } from "./components/ConnectWallet";
import { CheckLicence } from "./components/CheckLicence";
import { IssueLicenceForm } from "./components/IssueLicenceForm";
import { RevokeLicenceForm } from "./components/RevokeLicenceForm";
import { MyLicences } from "./components/MyLicences";
import { connectWallet, getOwner } from "./services/licenceService";
import { getErrorMessage } from "./services/errorMessages";

export const App = () => {
  const [account, setAccount] = useState("");
  const [owner, setOwner] = useState("");
  const [error, setError] = useState("");

  const handleConnect = async () => {
    try {
      setAccount(await connectWallet());
      setOwner(await getOwner());
      setError("");
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  const isPublisher = account !== "" && account.toLowerCase() === owner.toLowerCase();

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
        {isPublisher && (
          <section>
            <h2>Publisher</h2>
            <h3>Issue a licence</h3>
            <IssueLicenceForm />
            <h3>Revoke a licence</h3>
            <RevokeLicenceForm />
          </section>
        )}
        {account && (
          <section>
            <h2>My licences</h2>
            <MyLicences account={account} />
          </section>
        )}
      </main>
    </>
  );
};

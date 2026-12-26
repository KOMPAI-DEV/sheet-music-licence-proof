type ConnectWalletProps = {
  account: string;
  connect: () => void;
};

export const ConnectWallet = ({ account, connect }: ConnectWalletProps) => {
  if (account) {
    return <p className="account">Connected: {account}</p>;
  }
  return (
    <button type="button" onClick={connect}>
      Connect wallet
    </button>
  );
};

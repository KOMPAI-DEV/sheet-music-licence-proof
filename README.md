# Sheet Music Licence Proof

A dApp that keeps a public record of licences for digital sheet music.

## What it does

Schools buy licences to use digital sheet music with a certain number of students. Afterwards it can be hard to show that a licence is real and still valid. This app lets the publisher record each licence on a blockchain, so that anyone can check it.

- **Issue:** the publisher records a licence for a school's wallet address.
- **Check:** anyone can enter a licence number and see if it is valid, revoked or not found.
- **Revoke:** the publisher can revoke a licence. It stays in the register with the status Revoked.

Only the publisher, who owns the contract, can issue and revoke. The contract stores the licence number, a work ID, the school's wallet address, the number of students, the time of issue and the status. It stores no names and no sheet music.

This is a school project. The publisher, Notnot AB, is made up, and everything runs on the Sepolia test network.

## Screenshots

Anyone can check a licence, without a wallet:

![Check a licence](docs/screenshots/check-valid.png)

The publisher issues a licence:

![Issue a licence](docs/screenshots/publisher-issue.png)

A school sees its own licences:

![My licences](docs/screenshots/my-licences.png)

## User guide

Checking a licence needs no wallet. The publisher and the schools need the MetaMask browser extension, set to the Sepolia network. Use only one wallet extension at a time. If another one is switched on, Connect wallet may not reach MetaMask. After changing account or network in MetaMask, reload the page and connect again.

**Anyone**

1. Open the app.
2. Enter a licence number under Check a licence and click Check.
3. Read the status: Valid, Revoked or Not found.

**School**

1. Click Connect wallet and approve in MetaMask.
2. Read the list under My licences.

**Publisher**

1. Click Connect wallet with the account that owns the contract. The Publisher section appears.
2. To issue a licence, fill in the school's wallet address, the work ID and the number of students. Click Issue licence and confirm in MetaMask.
3. To revoke a licence, enter its number under Revoke a licence. Click Revoke licence and confirm in MetaMask.

Issuing and revoking cost a small gas fee, paid in test ETH. Checking and reading are free.

## Tech stack

- Solidity 0.8.31
- OpenZeppelin Contracts 5.5.0 (Ownable)
- Foundry 1.11.0
- React 19, TypeScript 6 and Vite 8
- ethers 6
- MetaMask
- Sepolia test network

## Project structure

- `contracts/src`: the contract, `LicenceProof.sol`
- `contracts/test`: the contract's tests
- `contracts/script`: the deploy script
- `contracts/broadcast`: the receipt from the deployment
- `frontend/src/config.ts`: the contract's address and ABI, and the network
- `frontend/src/models`: the types the app uses
- `frontend/src/services`: all calls to the contract, and the error messages
- `frontend/src/components`: the parts of the page
- `docs`: the test log and the screenshots

## Getting started

You need Git, [Foundry](https://getfoundry.sh) and [Node.js](https://nodejs.org) (tested with version 26). To issue and revoke you also need MetaMask.

```
git clone --recurse-submodules https://github.com/KOMPAI-DEV/sheet-music-licence-proof.git
cd sheet-music-licence-proof/contracts
forge build
forge test
cd ../frontend
npm install
npm run dev
```

Then open http://localhost:5173 and check licence number 1.

`--recurse-submodules` also downloads forge-std and OpenZeppelin, which are git submodules in `contracts/lib`. If you cloned without it, run `git submodule update --init --recursive`.

No `.env` file is needed to run the tests or the app. It is only used to deploy the contract. `contracts/.env.example` shows what it contains.

## Tests

Run the tests from the `contracts` folder:

```
cd contracts
forge test
```

There are 18 tests. Coverage for `src/LicenceProof.sol`, measured with `forge coverage` on 29 December 2026: lines 100.00%, statements 100.00%, branches 100.00%, functions 100.00%.

The whole flow has also been tested on Sepolia, from the app to the contract. See the [test log](docs/test-log.md).

## Deployment

- Network: Sepolia
- Contract address: `0x2Ed90DD668344aAe053738a918C9F0C3256989F3`
- Verified source code: https://sepolia.etherscan.io/address/0x2Ed90DD668344aAe053738a918C9F0C3256989F3
- Deployed: 26 December 2026

Deployed and verified from the `contracts` folder with:

```
forge script script/LicenceProof.s.sol --rpc-url sepolia --account publisher --broadcast --verify
```

## Design decisions

- `getLicence` never reverts. For a licence number that does not exist it returns status `NotFound` and empty fields, so the app can show "Not found" without handling an error.
- `transferOwnership` and `renounceOwnership` from OpenZeppelin's Ownable are kept unchanged. The code is reviewed and widely used, and the publisher may need to move to a new wallet. After `renounceOwnership` nobody can issue or revoke licences any more. Existing licences can still be read.
- The contract does not accept ETH. It has no `receive` or `fallback` function, so a direct transfer is rejected.
- There is no backend. The app talks directly to the contract, and the contract is the only place where licences are stored.
- Reading does not go through MetaMask. The app reads from a public Sepolia node, so anyone can check a licence without a wallet. Only issuing and revoking use MetaMask.
- The Publisher section is hidden for everyone but the owner. That only keeps the page simple. The real protection is in the contract, which rejects calls from any other account.
- The app does not follow changes in MetaMask. The user reloads the page after changing account or network, which keeps the code simple.

## Licence

The code is released under the MIT licence. See [LICENSE](LICENSE).

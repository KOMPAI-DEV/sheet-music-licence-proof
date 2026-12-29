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

## Getting started

## Tests

Run the tests from the `contracts` folder:

```
cd contracts
forge test
```

There are 18 tests. Coverage for `src/LicenceProof.sol`, measured with `forge coverage` on 25 December 2026: lines 100.00%, statements 100.00%, branches 100.00%, functions 100.00%.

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

## Licence

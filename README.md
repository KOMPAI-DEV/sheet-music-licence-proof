# Sheet Music Licence Proof

A dApp that keeps a public record of licences for digital sheet music.

## What it does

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

## Design decisions

- `getLicence` never reverts. For a licence number that does not exist it returns status `NotFound` and empty fields, so the app can show "Not found" without handling an error.
- `transferOwnership` and `renounceOwnership` from OpenZeppelin's Ownable are kept unchanged. The code is reviewed and widely used, and the publisher may need to move to a new wallet. After `renounceOwnership` nobody can issue or revoke licences any more. Existing licences can still be read.
- The contract does not accept ETH. It has no `receive` or `fallback` function, so a direct transfer is rejected.

## Licence

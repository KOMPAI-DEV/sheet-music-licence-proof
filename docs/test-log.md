# End-to-end test log

- Date: 28 December 2026
- Network: Sepolia
- Contract: [0x2Ed90DD668344aAe053738a918C9F0C3256989F3](https://sepolia.etherscan.io/address/0x2Ed90DD668344aAe053738a918C9F0C3256989F3)
- Browser: Google Chrome 159 on macOS

## How the tests were run

All tests ran in the finished app against the deployed contract on Sepolia. The Wallet column shows how each test was done:

- **MetaMask**: by hand in the browser, with the real MetaMask extension. Every transaction was sent this way.
- **Script**: by a script that clicks in the app in Chrome. A small stand-in for MetaMask gives the app an account address and a network. It cannot sign or send anything, so these tests only read from the contract or stop before a transaction.
- **None**: by the same script, with no wallet in the browser.

Licence 1 was issued on 26 December 2026 and is still valid. Licence 2 was issued and revoked during the test. Licence 3 was issued later the same day, after all the tests and most of the screenshots were done.

## Results

| # | Account | Wallet | Action | Expected | Result |
|---|---|---|---|---|---|
| 1 | Publisher | MetaMask | Connect the wallet | The address is shown after Connected, and the Publisher section is visible | OK |
| 2 | Publisher | MetaMask | Issue a licence to School: work ID 4022, 25 students | "Licence #2 issued." and a [link to the transaction](https://sepolia.etherscan.io/tx/0x43ebc1741fe8cfe506ae733f42345a51eeef65d89eafa8698192a75cfe711431) with status Success | OK |
| 3 | School | Script | Connect the wallet | My licences shows licence 1 as Valid with 30 students, and there is no Publisher section | OK |
| 4 | Anyone | None | Check licence 1 | Valid, work ID 4021, the School address as holder, issued 26 Dec 2026 | OK |
| 5 | Publisher | MetaMask | Revoke licence 2 | "Licence #2 revoked." and a [link to the transaction](https://sepolia.etherscan.io/tx/0x1d3dd0cabe1ba831674db36aea17584b9e55f4e82ca97a0836de962f2f154426) with status Success | OK |
| 6 | Anyone | None | Check licence 2 | Revoked | OK |
| 7 | School | Script | Connect the wallet after the revocation | My licences still shows licence 2, now as Revoked | OK |
| 8 | Outsider | Script | Connect the wallet | "No licences for this wallet", and there is no Publisher section | OK |
| 9 | Publisher | MetaMask | Revoke licence 2 again | "This licence is already revoked." | OK |
| 10 | Publisher | MetaMask | Revoke licence 999 | "This licence does not exist." | OK |
| 11 | Publisher | Script | Issue a licence to the address "abc" | "Enter a valid wallet address." and the wallet does not open | OK |
| 12 | Publisher | Script | Issue a licence for 0 students | "Work ID and number of students must be whole numbers greater than 0." and the wallet does not open | OK |
| 13 | Publisher | MetaMask | Issue a licence to the zero address | "The holder address is not valid." | OK |
| 14 | Publisher | MetaMask | Issue a licence and reject it in MetaMask | "You rejected the request in MetaMask." No licence is created: number 3 still gave Not found afterwards | OK |
| 15 | Anyone | None | Check number 999, then the text "abc" | Not found, then "Enter a whole number greater than 0." | OK |
| 16 | Publisher | Script | Connect with the wallet on Ethereum Mainnet | "Wrong network. Switch MetaMask to Sepolia and reload the page." | OK |
| 17 | – | – | Run `forge test --match-test NonOwner` | 2 tests pass: the contract stops anyone but the owner from issuing and revoking | OK |

## Notes

- **Two wallet extensions.** Connect wallet did nothing at first, because the Phantom extension was also installed. Both wallets use the same place in the browser, `window.ethereum`. The app worked with MetaMask once Phantom was removed.
- **Smart account.** MetaMask turned the Publisher account into a smart account when licence 2 was issued. Etherscan shows both transactions as "Redeem Delegations" on MetaMask's own contract, which then calls this contract. The likely reason is MetaMask's option "Added protection", which was switched on (see `metamask-confirm.png`). The owner check and the events work as usual.
- **Screenshots.** `my-licences.png` was taken with the stand-in wallet. It shows real data from the contract.

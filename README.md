# Solana Devnet Wallet Airdrop Script

This project demonstrates how to create a new Solana wallet, display its public and secret keys, check its balance, request an airdrop of SOL on the devnet, and confirm the transaction using the `@solana/web3.js` library.

## Features

- Generates a new Solana wallet (keypair) each run
- Prints the wallet's public and secret keys
- Checks and displays the wallet's balance before and after airdrop
- Requests an airdrop of 2 SOL on the Solana devnet
- Confirms the airdrop transaction using the latest blockhash
- Provides a Solana Explorer link to view the transaction

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- Internet connection (to access Solana devnet)

## Installation

1. Initialize a new Node.js project (if you haven't already):
   ```sh
   npm init -y
   ```
2. Install the Solana web3.js library:
   ```sh
   npm install @solana/web3.js
   ```

## Usage

1. Run the script:
   ```sh
   node index.js
   ```
2. The script will:
   - Generate a new wallet and print its public and secret keys
   - Show the initial wallet balance (should be 0)
   - Request an airdrop of 2 SOL and print the transaction signature and explorer link
   - Confirm the airdrop transaction
   - Show the updated wallet balance

## Notes

- The airdrop is only available on the Solana devnet and may be subject to rate limits. If you receive a 429 error, wait and try again later or use the [Solana Faucet](https://faucet.solana.com).
- Each run generates a new wallet; previous wallets are not saved.
- The secret key is printed in hex format for demonstration purposes. **Never share your secret key for real wallets.**

## License

This project is for educational purposes and is provided as-is.

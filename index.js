// This script creates a new Solana wallet, prints its public and secret keys, checks the wallet balance, requests an airdrop of 2 SOL on the devnet, and then checks the balance again. It demonstrates basic wallet operations using the @solana/web3.js library.
//
// Steps:
// 1. Generate a new wallet (keypair).
// 2. Print the public and secret keys.
// 3. Check and print the wallet's balance.
// 4. Request an airdrop of 2 SOL to the wallet on the devnet.
// 5. Confirm the airdrop transaction.
// 6. Print the updated wallet balance.

// Import required Solana web3.js classes and constants
const {
	Connection,
	PublicKey,
	clusterApiUrl,
	Keypair,
	LAMPORTS_PER_SOL,
} = require("@solana/web3.js");

// Generate a new random wallet (keypair)
const wallet = Keypair.generate();

// Get the public key in base58 format (for display)
const publicKey = wallet.publicKey.toBase58();
// Get the secret key as a hex string (for display)
const secretKey = Buffer.from(wallet.secretKey).toString("hex");

// Print the public and secret keys
console.log("Public Key:", publicKey);
console.log("Secret Key:", secretKey);

// Function to get and print the wallet's balance
const getWalletBalance = async () => {
	try {
		// Connect to the Solana devnet cluster
		const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
		// Fetch the balance for the wallet's public key
		const walletBalance = await connection.getBalance(wallet.publicKey);
		console.log(`Wallet balance is ${walletBalance}`);
	} catch (error) {
		console.error(error);
	}
};

// Function to request an airdrop of 2 SOL and confirm the transaction
const airDropSol = async () => {
	try {
		// Connect to the Solana devnet cluster
		const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
		// Request an airdrop of 2 SOL to the wallet's public key
		const fromAirDropSignature = await connection.requestAirdrop(
			wallet.publicKey,
			2 * LAMPORTS_PER_SOL
		);
		// Print the airdrop transaction signature and explorer link
		console.log("Airdrop signture:", fromAirDropSignature);
		console.log(
			"Check status at:https://explorer.solana.com/tx/" +
				fromAirDropSignature +
				"?cluster=devnet"
		);
		// Wait for a few seconds to allow the transaction to be processed
		await new Promise((resolve) => setTimeout(resolve, 5000));
		// Get the latest blockhash for confirmation
		const latestBlockhash = await connection.getLatestBlockhash();
		// Confirm the airdrop transaction
		await connection.confirmTransaction({
			signature: fromAirDropSignature,
			blockhash: latestBlockhash.blockhash,
			lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
		});
		console.log("Airdrop Confirmed");
	} catch (err) {
		console.log(err);
	}
};

// Main function to run the steps in order
const main = async () => {
	await getWalletBalance(); // Print initial balance
	await airDropSol(); // Request airdrop and confirm
	await getWalletBalance(); // Print updated balance
};

main(); // Run the main function

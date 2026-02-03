const {Connection, PublicKey, clusterApiUrl, Keypair, LAMPORTS_PER_SOL} = require('@solana/web3.js');

const wallet = new Keypair();

const publicKey = new PublicKey(wallet._keypair.publicKey)
const secretKey = wallet._keypair.secretKey

const getWalletBalance = async() => {
    try {
        const connection = new Connection('http://localhost:8899', 'confirmed');
        const walletBalance = await connection.getBalance(publicKey);
        console.log(`Wallet balance: ${walletBalance / LAMPORTS_PER_SOL} SOL`);
    } catch (error){
        console.error(error)
    }
}

const airDropSol = async() => {
    try{
        const connection = new Connection('http://localhost:8899', 'confirmed');
        const fromAirDropSignature = await connection.requestAirdrop(
            publicKey,
            2 * LAMPORTS_PER_SOL
        );
        await connection.confirmTransaction(fromAirDropSignature);
        console.log('Airdrop successful!');
    } catch (error){
        console.error(error)
    }
}

const main = async() => {
    await getWalletBalance();
    await airDropSol();
    await getWalletBalance();
}
main();
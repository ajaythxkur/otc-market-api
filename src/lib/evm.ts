import { ethers, JsonRpcProvider } from "ethers";
import { EVM_SECRET_KEY } from "../utils/env";
import { PreMarketAdminAbi } from "../utils/adminABI";
const provider = new JsonRpcProvider("http://127.0.0.1:8545", undefined, {
    staticNetwork: true
});

const signer = provider.getSigner(EVM_SECRET_KEY)
signer.then((value)=> console.log(value.address))
const cA = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const admin = new ethers.Contract(cA, PreMarketAdminAbi, provider);
const wallet = new ethers.Wallet(EVM_SECRET_KEY, provider)
const cSigner = admin.connect(wallet);
// Step 1 => create config
const fee_wallet = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";
const fee_settle = 2.5; /// %age
const fee_cancel = 1; /// %age

// what is the function to create config??
// let tx = await cSigner.createConfig(fee_wallet, fee_settle, fee_cancel)

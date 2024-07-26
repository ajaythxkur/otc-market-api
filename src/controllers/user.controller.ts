// import { Wallet } from "../models/wallet.models";

// class UserController{
//     static async createOrGetUser(req: Request, res: Response) {
//         try {

//             // const body = req.body;
//             // const addressExists = await Wallet.findOne({ address: body.address });

//             // // const config = await Config.findOne({ _id: id }, "feeWallet feeSettle feeCancel onChainId txHash network").populate("network", "name rpcUrl explorerUrl iconUrl");
//             // // if(!config){
//             // //     throw new Error("Incorrect config id")
//             // // }
//             // res.json({ message: "User fetched successfully", data: config })
//         } catch (error: any) {
//             res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
//         }
//     }
// }
// export default UserController;
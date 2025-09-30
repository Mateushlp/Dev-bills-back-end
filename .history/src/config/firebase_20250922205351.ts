import admin from "firebase-admin"
import { env } from "./env"
import { IFFT } from "@tensorflow/tfjs";
import { error } from "console";

const initializeAppFirebaseAdmin = ():void =>{
    if(admin.app.length > 0) return 


     const authHeader = Request.headers.authorization;
console.log("HEADER:", authHeader);

    const { FIREBASE_CLIENTE_EMAIL,FIREBASE_PRIVATE_KEY,FIREBASE_PROJECT_ID} = env;

    if(!FIREBASE_CLIENTE_EMAIL || !FIREBASE_PRIVATE_KEY || FIREBASE_PROJECT_ID){
        throw new Error(" falha ao iniciar firebase - faltando as credenciais");
    }
        try{
             admin.initializeApp({
                credential: admin.credential.cert({
                    projectId:FIREBASE_PROJECT_ID,
                    clientEmail:FIREBASE_CLIENTE_EMAIL,
                    privateKey:FIREBASE_PRIVATE_KEY,
                })
            })
        }catch(err){
            console.log("falha ao conectar ao firebase",err)
            process.exit(1);
        }
};
export default initializeAppFirebaseAdmin;
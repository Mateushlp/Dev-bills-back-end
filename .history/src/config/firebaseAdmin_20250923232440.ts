import * as admin from "firebase-admin";
import serviceAccount from "../config/serviceAccountKey.json"; // chave do Firebase Admin SDK

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default admin;

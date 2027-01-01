import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDUXlSiIWo7_X1PCcDQ7oVyfX_myCF6ws8",
  authDomain: "dr-sreekanth-dental-clinic.firebaseapp.com",
  projectId: "dr-sreekanth-dental-clinic",
  storageBucket: "dr-sreekanth-dental-clinic.firebasestorage.app",
  messagingSenderId: "151035902747",
  appId: "1:151035902747:web:ad6685993fc10fd21071be"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

export default async function handler(req, res) {
  const cardId = String(req.query?.card || "drsksreekanth").trim() || "drsksreekanth";
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");

  try {
    const snap = await getDoc(doc(db, "cards", cardId));
    const data = snap.exists() ? snap.data() : {};
    const raw = data.ogImageData || data.photoUrl || data.logoUrl || "";

    if (raw.startsWith("data:image/")) {
      const [meta, base64] = raw.split(",");
      const mime = meta.match(/data:(image\/[a-zA-Z0-9+.-]+);base64/)?.[1] || "image/jpeg";
      const buf = Buffer.from(base64, "base64");
      res.setHeader("Content-Type", mime);
      return res.status(200).send(buf);
    }

    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      return res.redirect(302, raw);
    }
  } catch (err) {
    console.error("og-image error:", err);
  }

  return res.redirect(302, "/icon.png?v=3");
}

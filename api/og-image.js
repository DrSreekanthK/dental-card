```javascript
export default async function handler(req, res) {
  try {
    const projectId = "dr-sreekanth-dental-clinic";
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/cards/drsksreekanth`;
    const response = await fetch(url, { cache: "no-store" });
    const data = await response.json();

    const ogImageData =
      data?.fields?.ogImageData?.stringValue ||
      data?.fields?.photoUrl?.stringValue ||
      data?.fields?.logoUrl?.stringValue ||
      "";

    // If a base64 image was uploaded inside the app editor, serve it directly to WhatsApp/Telegram
    if (ogImageData.startsWith("data:image/")) {
      const match = ogImageData.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (match) {
        const mimeType = match[1];
        const buffer = Buffer.from(match[2], "base64");
        res.setHeader("Content-Type", mimeType);
        res.setHeader("Content-Length", buffer.length);
        res.setHeader("Cache-Control", "public, max-age=0, s-maxage=0, must-revalidate");
        return res.status(200).send(buffer);
      }
    }

    // Fallback to the static icon.png in the repository
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    return res.redirect(302, "https://doctorsreek.vercel.app/icon.png");
  } catch (err) {
    return res.redirect(302, "https://doctorsreek.vercel.app/icon.png");
  }
}
```

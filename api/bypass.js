// api/bypass.js
import fetch from 'node-fetch';

const MAIN_API = "https://rocky-bhai-link-bypass-api.onrender.com/bypass";
const SECRET_KEY = "9d815189412d9390cda93315a65fdf6e";

export default async function handler(req, res) {
  const link = req.query.link;
  if (!link) {
    return res.status(400).json({ status: "error", message: "link missing" });
  }

  const start = Date.now();
  try {
    const r = await fetch(`${MAIN_API}?key=${SECRET_KEY}&link=${link}`);
    const data = await r.json();

    const time_taken = ((Date.now() - start) / 1000).toFixed(2);
    return res.status(200).json({
      status: "success",
      original: link,
      bypassed: data.bypassed || data.result,
      time_taken: time_taken + "s"
    });

  } catch (err) {
    return res.status(500).json({ status: "failed", error: err.message });
  }
}

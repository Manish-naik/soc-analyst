export default function handler(req, res) {
    res.status(200).send("SOC Lab: Check Vercel Function Logs for captured credentials. Vercel's filesystem is read-only, so live persistence requires a database link.");
}

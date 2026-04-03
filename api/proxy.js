export default async function handler(req, res) {
    const { url } = req.query;

    if (!url) {
        return res.status(400).send('Please provide a URL parameter (?url=https://...)');
    }

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'TiviMate/4.7.0 (Linux; Android 11)',
                'Referer': 'https://tivimate.viulk.xyz/',
                'Origin': 'https://tivimate.viulk.xyz'
            }
        });

        const contentType = response.headers.get('content-type');
        const data = await response.arrayBuffer();

        // CORS Headers අනිවාර්යයෙන්ම ඕනේ
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        res.setHeader('Content-Type', contentType);

        return res.status(200).send(Buffer.from(data));
    } catch (error) {
        return res.status(500).send('Proxy Error: ' + error.message);
    }
}

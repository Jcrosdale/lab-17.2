import express from 'express'
const app = express();

const PORT = process.env.PORT || 10000;

app.send('/', (req, res) => {
    res.send('Server is running.');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
});
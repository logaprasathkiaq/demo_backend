const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Backend Application!');
});

app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: 'Loga' },
        { id: 2, name: 'Raj' },
        { id: 3, name: 'Prasath' }
    ]);
});

const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

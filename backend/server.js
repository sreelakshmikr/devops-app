const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const items = [{ id: 1, name: 'Sample A' }, { id: 2, name: 'Sample B' }];

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/items', (req, res) => res.json(items));

app.listen(5000, () => console.log('Backend on 5000'));

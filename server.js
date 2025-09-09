const express = require('express');
const serveIndex = require('serve-index');
const path = require('path');
const app = express();
const port = 3000;
app.use('/songs', express.static(path.join(__dirname, 'songs')), serveIndex(path.join(__dirname, 'songs'), { icons: true }));
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/songs`);
});
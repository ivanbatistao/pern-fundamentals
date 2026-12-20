import express from 'express';

const app = express();
const port = 3000

app.get("/", (_req, res) => {
    res.send("Hello from Ivan's api");
});

app.listen(port, () => `Server listening on port ${port}`)
const express = require('express');
const cors = require('cors');
const app = express();

const corsOptions = {
    origin: "http://localhost:3000"
};

app.use(cors(corsOptions));

app.get('/api/mensagem', (req, res) => {
    res.send("Mensagem secreta da API em 8080 - COM PERMISSÃO CORS!");
});

app.listen(8080, () => {
    console.log("Backend rodando na porta 8080 (COM CORS)");
});

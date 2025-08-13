const express = require("express");
const fs = require("fs").promises;
const server = express();
const porta = 8000;
const cors = require("cors");

const path = require("path");

server.use(cors());
server.use(express.json());


server.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
})

const paths = {
    "carros": "./data/carros.json",
    "filmes": "./data/filmes.json",
    "pessoas": "./data/pessoas.json"
}



async function getData(path) {
    try {
      const data = await fs.readFile(path, "utf-8");
      return JSON.parse(data);
    } catch (err) {
      return { error: err.message };
    }
  }

async function getCarroByModelo(Modelo){
    try {
        const carros = await getData(paths.carros);
        const carro = carros.find(c => c.modelo.toLowerCase() === Modelo.toLowerCase());
        return carro ? carro : { error: "Carro não encontrado" };
    } catch (err) {
        return { error: err.message };
    }
}

async function getPessoaByName(name) {
    try {
        const pessoas = await getData(paths.pessoas)
        const pessoa = pessoas.find(p => p.nome.toLowerCase() === name.toLowerCase());
        return pessoa ? pessoa : { error: "Pessoa não encontrada" };
    } catch (err) {
        return { error: err.message };
    }
}

async function getFilmeByTitulo(titulo) {
    try {
        const filmes = await getData(paths.filmes)
        const filme = filmes.find(f => f.titulo.toLowerCase() === titulo.toLowerCase());
        return filme ? filme : { error: "Filme não encontrado" };
    } catch (err) {
        return { error: err.message };
    }
}


server.get("/carros/:modelo", async (req, res) => {
    const modelo = req.params.modelo;
    const carro = await getCarroByModelo(modelo);
    res.json(carro);
})
server.get("/pessoas/:nome", async (req, res) => {
    const nome = req.params.nome;
    const pessoa = await getPessoaByName(nome);
    res.json(pessoa);
});

server.get("/filmes/:nome", async (req, res) => {
    const nome = req.params.nome;
    const filme = await getFilmeByTitulo(nome);
    res.json(filme);
});

server.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  })
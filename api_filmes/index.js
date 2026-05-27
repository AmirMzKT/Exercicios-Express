import { filmes } from "./dados/dados.js";
import { criarFilme } from "./svc/criarFilme.js";
import { listarFilme } from "./svc/listarFilme.js";
import { atualizarFilme } from "./svc/atualizarFilme.js";
import { deletarFilme } from "./svc/deletarFilme.js";

import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
    res.send("Servidor Operante!")
});

// POST
app.post("/filmes", (req, res) => {
    const { titulo, diretor, ano, genero } = req.body;
    const { data, error } = criarFilme(titulo, diretor, ano, genero);

    if (error) {
        return res.status(400).send({ message: error })
    };

    res.status(201).send({ message: "Filme cadastrado com sucesso.", filmes: data });
});

// GET
app.get("/filmes", (req, res) => {
    const { data } = listarFilme();
    res.status(200).send(data);
});

// PUT
app.put("/filmes/:id", (req, res) => {
    const { id } = req.params;
    const { titulo, diretor, ano, genero } = req.body;
    const { data, error } = atualizarFilme(id, titulo, diretor, ano, genero);

    if (error) {
        return res.status(404).send({ message: error })
    };

    res.status(200).send({ message: "Filme deletado com sucesso.", filmes: data });
});

// DELETE
app.delete("/filmes/:id", (req, res) => {
    const { id } = req.params;
    const { data, error } = deletarFilme(id);

    if (error) {
        return res.status(404).send({ message: error })
    };

    res.status(200).send({ message: "Filme deletado com sucesso", filmes: data });
});

// GET - Busca
app.get("/filmes/busca", (req, res) => {
    const { titulo, diretor, ano, genero } = req.body;

    if (titulo) {
        const resultadoBusca = filmes.filter((filme) => filme.titulo.toLowerCase().includes(titulo.toLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso", filmeEncontrado: resultadoBusca});
    };
    if (diretor) {
        const resultadoBusca = filmes.filter((filme) => filme.diretor.toLowerCase().includes(diretor.toLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso", filmeEncontrado: resultadoBusca});
    };
    if (ano) {
        const resultadoBusca = filmes.filter((filme) => filme.ano.toLowerCase().includes(ano.toLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso", filmeEncontrado: resultadoBusca});
    };
    if (genero) {
        const resultadoBusca = filmes.filter((filme) => filme.genero.toLowerCase().includes(genero.toLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso", filmeEncontrado: resultadoBusca});
    };
})

// Rota
app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`);
});
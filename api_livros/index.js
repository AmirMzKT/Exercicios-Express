import { livros } from "./dados/dados.js";
import { criarLivro } from "./svc/criarLivro.js";
import { listarLivros } from "./svc/listarLivro.js";
import { atualizarLivro } from "./svc/atualizarLivro.js";
import { deletarLivro } from "./svc/deletarLivro.js";

import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
    res.send("Servidor operante!");
});

// POST
app.post("/livros", (req, res) => {
    const { titulo, autor, ano, genero } = req.body;
    const { data, error } = criarLivro(titulo, autor, ano, genero);

    if (error) {
        return res.status(400).send({ message: error })
    };

    res.status(201).send({ message: "Livro cadastrado com sucesso!", livros: data });
});

// GET
app.get("/livros", (req, res) => {
    const data = listarLivros();
    res.status(200).send(data);
});

// PUT
app.put("/livros/:id", (req, res) => {
    const { id } = req.params;
    const { titulo, autor, ano, genero } = req.body;
    const { data, error } = atualizarLivro(id, titulo, autor, ano, genero);

    if (error) {
        return res.status(404).send({ message: error })
    };

    return res.status(200).send({ message: "Livro atualizado com sucesso.", livros: data });
});

// DELETE
app.delete("/livros/:id", (req, res) => {
    const { id } = req.params;
    const { data, error } = deletarLivro(id);

    if (error) {
        return res.status(404).send({ message: error })
    };

    res.status(200).send({ message: "Livro deletado com sucesso!", livros: data});
});

// GET - Busca
app.get("/livros/busca", (req, res) => {
    const { titulo, autor, ano, genero } = req.query;

    if (titulo) {
        const resultadoBusca = livros.filter((livro) => livro.titulo.toLowerCase().includes(titulo.toLocaleLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso!", livroEcontrado: resultadoBusca });
    };

    if (autor) {
        const resultadoBusca = livros.filter((livro) => livro.autor.toLowerCase().includes(autor.toLocaleLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso!", livroEcontrado: resultadoBusca });
    };

    if (ano) {
        const resultadoBusca = livros.filter((livro) => livro.ano.toLowerCase().includes(ano.toLocaleLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso!", livroEcontrado: resultadoBusca });
    };

    if (genero) {
        const resultadoBusca = livros.filter((livro) => livro.genero.toLowerCase().includes(genero.toLocaleLowerCase()));
        
        return res.status(200).send({ message: "Busca realizada com sucesso!", livroEcontrado: resultadoBusca });
    };

    res.status(400).send({ message: "O termo de busca é obrigatório!" });
});

app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`);
});



/*
Exemplo de array
{
    id; 1,
    titulo: "O Hobbit",
    autor: "J. R. R Toljien",
    ano: 1937,
    genero: "Fantasia"
}
*/
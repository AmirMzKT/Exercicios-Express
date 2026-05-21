import { estudantes } from "./dados/dados.js";
import { atualizarEstudante } from "./svc/atualizarEstudante.js";
import { criarEstudante } from "./svc/criarEstudante.js"
import { deletarEstudante } from "./svc/deletarEstudante.js";
import { listarEstudantes } from "./svc/listarEstudante.js";

import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
    res.send("Servidor operante!");
});

// POST
app.post("/estudantes", (req, res) => {
    const { nome, matricula, curso, ano } = req.body;
    const { data, error } = criarEstudante(nome, matricula, curso, ano);

    if (error) {
        return res.status(400).send({ message: error });
    };

    res.status(201).send({ message: "Perfil do estudante criado com sucesso!", estudantes: data });
});

// GET
app.get("/estudantes", (req, res) => {
    const data = listarEstudantes();
    res.status(200).send(data);
});

// PUT
app.put("/estudantes/:id", (req, res) => {
    const { id } = req.params;
    const { nome, matricula, curso, ano } = req.body;
    const { data, error } = atualizarEstudante(id, nome, matricula, curso, ano);

    if (error) {
        return res.status(404).send({ message: error });
    }

    return res.status(200).send({ message: "Perfil do estudante atualizado com sucesso.", estudantes: data });
});

// DELETE
app.delete("/estudantes/:id", (req, res) => {
    const { id } = req.params;
    const { data, error } = deletarEstudante(id);

    if (error) {
        return res.status(404).send({ message: error });
    }

    res.status(200).send({ message: "Perfil do estudante deletado com sucesso.", estudantes: data});
})

// GET - Busca
app.get("/estudantes/busca", (req, res) => {
    const { nome, matricula, curso } = req.query;

    if (nome) {
      const resultadoBusca = estudantes.filter((estudante) => estudante.nome.toLowerCase().includes(nome.toLowerCase()));
      return res.status(200).send({message: "Busca realizada com sucesso!", estudantesEncontrados: resultadoBusca});
    }
  
    if (matricula) {
      const resultadoBusca = estudantes.filter((estudante) => estudante.matricula.toLowerCase().includes(matricula.toLowerCase()));
      return res.status(200).send({message: "Busca realizada com sucesso!", estudantesEncontrados: resultadoBusca});
    }
  
    if (curso) {
      const resultadoBusca = estudantes.filter((estudante) => estudante.curso.toLowerCase().includes(curso.toLowerCase()));
      return res.status(200).send({message: "Busca realizada com sucesso!", estudantesEncontrados: resultadoBusca});
    }
  
    res.status(400).send({message: "O termo de busca é obrigatório!"});
  });

app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`);
});
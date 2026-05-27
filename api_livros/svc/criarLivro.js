import { livros } from "../dados/dados.js";

// Create
export function criarLivro(titulo, autor, ano, genero) {
    if (!titulo || !autor || !ano || !genero) {
        return { error: "É necessário inserir todas as informações!" };
    };

    let proximoId = 1
    if (livros.length > 0) {
        const ultimoLivro = livros[livros.length - 1];
        proximoId = ultimoLivro.id + 1;
    };

    const novoLivro = {
        id: proximoId,
        titulo,
        autor,
        ano,
        genero
    };

    livros.push(novoLivro);
    return { data: novoLivro };
};
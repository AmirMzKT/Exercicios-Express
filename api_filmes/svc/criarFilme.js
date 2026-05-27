import { filmes } from "../dados/dados.js";

// Create
export function criarFilme(titulo, diretor, ano, genero) {
    if (!titulo || !diretor || !ano || !genero) {
        return { error: "É necessário inserir todas as informações!" }
    };

    let proximoId = 1;
    if (filmes.length > 0) {
        const ultimoFilme = filmes[filmes.length - 1];
        proximoId = ultimoFilme.id + 1;
    };

    const novoFilme = {
        id: proximoId,
        titulo,
        diretor,
        ano,
        genero
    };

    filmes.push(novoFilme);
    return { data: novoFilme };
};





/*
Exemplo de array
{
id: 1,
titulo: "Cidade de Deus",
diretor: "Fernando Meirelles",
ano: 2002,
genero: "Drama"
}
*/
import { filmes } from "../dados/dados.js";

// Update
export function atualizarFilme(id, titulo, diretor, ano, genero) {
    const idNum = parseInt(id);
    const filme = filmes.find(f => f.id === idNum);

    if (!filme) {
        return { error: "Filme não encontrado!" }
    };

    if (titulo !== undefined) {
        filme.titulo = titulo
    };
    if (diretor !== undefined) {
        filme.diretor = diretor
    };
    if (ano !== undefined) {
        filme.ano = ano
    };
    if (genero !== undefined) {
        filme.genero = genero
    };

    return { data: filme }
};
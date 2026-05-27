import { filmes } from "../dados/dados.js";

// Delete
export function deletarFilme(id) {
    const idNum = parseInt(id);
    const index = filmes.findIndex(f => f.id === idNum);

    if (index === -1) {
        return { error: "Filme não encontrado!" }
    };

    const filmeRemovido = filmes[index];

    filmes.splice(index, 1);

    return { data: filmeRemovido };
};
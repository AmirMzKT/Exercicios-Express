import { livros } from "../dados/dados.js";

// Delete
export function deletarLivro(id) {
    const idNum = parseInt(id);
    const index = livros.findIndex(l => l.id === idNum);

    if (index === -1) {
        return { error: "Livro não encontrado." };
    }

    const livroRemovido = livros[index];

    livros.splice(index, 1);

    return { data: livroRemovido };
};
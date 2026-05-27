import { livros } from "../dados/dados.js";

// Update
export function atualizarLivro(id, titulo, autor, ano, genero) {
    const idNum = parseInt(id);
    const livro = livros.find(l => l.id === idNum);

    if (!livro) {
        return { error: "Livro não encontrado." };
    };

    if (titulo !== undefined) {
        livro.titulo = titulo
    };
    if (autor !== undefined) {
        livro.autor = autor
    };
    if (ano !== undefined) {
        livro.ano = ano
    };
    if (genero !== undefined) {
        livro.genero = genero
    };

    return { data: livro };
};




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
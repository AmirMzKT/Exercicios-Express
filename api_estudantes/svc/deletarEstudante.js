import { estudantes } from "../dados/dados.js"

// Delete
export function deletarEstudante(id) {
    const idNum = parseInt(id);
    const index = estudantes.findIndex(e => e.id === idNum);

    if (index === -1) {
        return { error: "Estudante não encontrado." };
    }

    const estudanteRemovido = estudantes[index];

    estudantes.splice(index, 1);

    return { data: estudanteRemovido }
}
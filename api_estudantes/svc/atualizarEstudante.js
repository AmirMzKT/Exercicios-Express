import { estudantes } from "../dados/dados.js"

// Update
export function atualizarEstudante(id, nome, matricula, curso, ano) {
    const idNum = parseInt(id);
    const estudante = estudantes.find(e => e.id === idNum);

    if (!estudante) {
        return { error: "Estudante não encontrado." };
    };

    if (nome !== undefined) {
        estudante.nome = nome;
      }
    if (matricula !== undefined) {
        estudante.matricula = matricula;
      }
    if (curso !== undefined) {
        estudante.curso = curso;
      }
    if (ano !== undefined) {
        estudante.ano = ano;
      }

      return { data: estudante };
};
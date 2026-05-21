import { estudantes } from "../dados/dados.js"

// Create
export function criarEstudante(nome, matricula, curso, ano) {
    if (!nome || !matricula || !curso || !ano) {
        return { error: "É necessário inserir todas as informações!"};
    };

    let proximoId = 1
    if (estudantes.length > 0) {
        const ultimoEstudante = estudantes[estudantes.length - 1];
        proximoId = ultimoEstudante.id + 1;
    };

    const novoEstudante = {
        id: proximoId,
        nome,
        matricula,
        curso,
        ano
    };

    estudantes.push(novoEstudante);
    return { data: novoEstudante };
};

/*
  let novoId = 1;
  if (baralhos.length > 0) {
    const ultimoBaralho = baralhos[baralhos.length - 1];
    novoId = ultimoBaralho.id + 1;
  }
*/


/*
{
"nome": "Ana Souza",
"matricula": "2026001",
"curso": "Desenvolvimento Web",
"ano": 2026
}
*/
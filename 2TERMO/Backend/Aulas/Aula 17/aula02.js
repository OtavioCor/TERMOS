const busca = require('./aula01') // Permite importar o function de outro file

function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id); // maquinas.find = procurar nas maquinas uma informação
    // => = Implica
    return encontrada ?? null; // ?? = OU, ou devolve o id ou não devolve nada
}

const lista = busca.carregarDados();

const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");



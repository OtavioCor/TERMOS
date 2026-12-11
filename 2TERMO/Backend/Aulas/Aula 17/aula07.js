const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    // Trecho base para carregamento do array json ↓
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];    
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

//Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id); // Índice = ID imposto // Find = Procura no arquivo maquinas

    if(indice === -1) { // Caso seja um valor impossível, avisará. Evitando bugs do sistema
        console.warn(`[AVISO] Maquina com ID ${id} não foi encontrada.`)
        return false;
    }
    // Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) { // Se no array tiver id e o id for diferente do id imposto. Avisará
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original for mantido.");
        delete dadosAtualizados.id; // Salva as outras informações, menos o novo ID
    } 
    // Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas[indice], 
        ...dadosAtualizados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`), maquinas[indice];
    return true;
}
console.log("Teste de atualizacao seguro")
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "Em Manutencao",
    id: 888
});

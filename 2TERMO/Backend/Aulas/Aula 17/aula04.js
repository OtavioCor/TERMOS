const fs = require('node:fs');
const path = require('node:path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2); 
    // JSON.stringify - Grava as informações em um formato de banco de dados
    // null - Permite que a função seja filtrada 
    // 2 - Quebra linha pelas vírgula dentro do documento json 

    //Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8')  // fs.writeFileSync - Sincroniza com um arquivo json 
    console.log("Base de dados atualizada no disco com sucesso.")
}
    // Dados para iniciar a gravação
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "Operacional"},
    {id: 2, nome: "Fresadora", setor: "Usinagem", status: "Em Manutenção"},
    {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "Operacional"}
]
// Chamar a função:
// salvarMaquinas(dadosIniciais);

module.exports = {
    salvarMaquinas
};
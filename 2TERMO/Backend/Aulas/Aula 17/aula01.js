const fs = require('node:fs'); // Permite importar a biblioteca do node
const path = require('node:path'); // Caminho da biblioteca

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');
// Armazena o array da "maquinas.json"
// __dirname = Na mesma pasta

function carregarDados() {
    try { // Tenta, caso encontre um erro vai para o catch
        if(!fs.existsSync(CAMINHO_ARQUIVO)) { // Caso não tenha o arquivo "maquinas.json"
        console.warn("Aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia."); // Warn = Aviso
        return []; // Evita que o código leia algo inexistente

        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8'); // Lê o arquivo na norma utf-8, garantindo caractéres específicos

        if(!texto.trim()) { // Remove espaços vazios
            return [];
        }
        return JSON.parse(texto); // parse - Abre e verifica
    } catch (erro) {    
        console.error("Erro critico ao carregar dados:", erro.message);
        return[];
    }
}

const dados = carregarDados(); 
console.log("Maquinas carregadas com sucesso:", dados.length) // Contabiliza quantos objetos tem na array

module.exports = { // Permite exportar functions, para utilizar em outros files
    carregarDados
}
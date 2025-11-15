// Array de atletas com nome e notas
let atletas = [
  { nome: "Cesar Abascal", notas: [10, 9.34, 8.42, 10, 7.88] },
  { nome: "Fernando Puntel", notas: [8, 10, 10, 7, 9.33] },
  { nome: "Daiane Jelinsky", notas: [7, 10, 9.5, 9.5, 8] },
  { nome: "Bruno Castro", notas: [10, 10, 10, 9, 9.5] }
];

// Função que calcula e exibe a média válida para cada atleta
function calcularMedia(atletas) {
  for (let i = 0; i < atletas.length; i++) {
    const atleta = atletas[i];
    
    // Clona o array de notas para não alterar o original e ordena em ordem crescente
    const notasOrdenadas = atleta.notas.slice().sort((a, b) => a - b);
    
    // Remove a menor e a maior nota
    const notasComputadas = notasOrdenadas.slice(1, notasOrdenadas.length - 1);
    
    // Calcula a soma das notas restantes
    const soma = notasComputadas.reduce((acc, nota) => acc + nota, 0);
    
    // Calcula a média
    const media = soma / notasComputadas.length;
    
    // Mostra as informações no console com formatação adequada
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${atleta.notas.join(', ')}`);
    console.log(`Média Válida: ${media.toFixed(2)}`);
    console.log(''); // Espaço para melhor visualização
  }
}

// Chamada da função para executar o cálculo e mostrar os resultados
calcularMedia(atletas);
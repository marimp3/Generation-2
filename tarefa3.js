const leia = require('readline-sync');

let pedido, quantidade, valorToltal;

pedido= leia.questionInt("\nDigite o codigo do produto: \n 1- Cachorro quente; \n2-X-Salada; \n3-X-Bacon; \n4-Bauru; \n5-Refigerante; \n6-Suco de laranja; ");
quantidade =leia.questionInt ("\Quantos voce quer? ");

switch(pedido){
    case 1:
        valorToltal= quantidade*10.00;
        console.log('\nProduto: Cachorro quente; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
    case 2:
        valorToltal= quantidade*15.00;
        console.log('\nProduto: X-Salada; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
    case 3:
        valorToltal= quantidade*18.00;
        console.log('\nProduto: X-Bacon; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
     case 4:
        valorToltal= quantidade*12.00;
        console.log('\nProduto: Bauru; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
     case 5:
        valorToltal= quantidade*8.00;
        console.log('\nProduto: Refrigerante; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
     case 6:
        valorToltal= quantidade*13.00;
        console.log('\nProduto: Suco de laranja; \nValor: '+ new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(valorToltal));
    break
    default:
        console.log('Voce não digitou uma opção válida.');

}
const leia = require('readline-sync');

let a, b, c;

a=leia.questionInt("\nDigite o valor de A: ");
b=leia.questionInt("\nDigite o valor de B: ");
c=leia.questionInt("\nDigite o valor de C: ");

if (a+b>c){
    console.log('A soma de A+B é maior que C.');
}else{
    console.log('A soma de A+B é menor que C.');
}
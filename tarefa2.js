const leia = require('readline-sync');

let numero;

numero = leia.questionInt("\nDigite qualquer numero: ");

if(numero%2===0 && numero>0){
    console.log('O numero '+ numero+ ' é par - positivo.');
} else if(numero%2===0 && numero<0){
    console.log('O numero '+ numero+ ' é par - negativo.');
} else if(numero%2!=0 && numero>0){
    console.log('O numero '+ numero+ ' é impar - positivo.');
} else if(numero%2!=0 && numero<0){
    console.log('O numero '+ numero+ ' é impar - negativo.');
}

const readlineSync = require('readline-sync');

const numero1 = parseFloat(readlineSync.question('Digite o 1 numero: '));
const numero2 = parseFloat(readlineSync.question('Digite o 2 numero: '));

const operacao = parseInt(readlineSync.question('Operacao (1-Soma, 2-Subtracao, 3-Multiplicacao, 4-Divisao): '));

let resultado;

switch (operacao) {
    case 1:
        resultado = numero1 + numero2;
        console.log(`${numero1} + ${numero2} = ${resultado}`);
        break;
    case 2:
        resultado = numero1 - numero2;
        console.log(`${numero1} - ${numero2} = ${resultado}`);
        break;
    case 3:
        resultado = numero1 * numero2;
        console.log(`${numero1} * ${numero2} = ${resultado}`);
        break;
    case 4:
        if (numero2 !== 0) {
            resultado = numero1 / numero2;
            console.log(`${numero1} / ${numero2} = ${resultado}`);
        } else {
            console.log('Divisao por zero nao e permitida.');
        }
        break;
    default:
        console.log('Operacao invalida!');
}
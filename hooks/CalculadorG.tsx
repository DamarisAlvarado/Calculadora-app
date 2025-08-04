/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useRef, useState } from 'react';


enum Operador{

    suma ='+',
    resta = '-',
    multiplicacion = 'x',
    division = '%',
}

export const calculadorG = () => {
    const[formula, setFormula] = useState('0');

    const [primerNumero, setPrimerNumero] = useState('0');
    const [segundoNumero, setsegundoNumero] = useState('0');

    const operadorP = useRef<Operador | undefined>(undefined);
    
    useEffect(() => {
        setFormula(primerNumero);
    }, [primerNumero]);


    
    const eliminar= () => {
        setPrimerNumero('0');
        setsegundoNumero('0');
        setFormula('0');
        operadorP.current = undefined;
    }

    const numerosPyN = ()=> {

        if(primerNumero.includes('-')){
            return setPrimerNumero(primerNumero.replace('-', ''));

        }
        setPrimerNumero('-'+primerNumero);
    }

    const eliminarAnterior = () => {
       
    }






    const hacernu= (numerostring: string) => {
       if(primerNumero.includes('.') && numerostring === '.') return;

       if(primerNumero.startsWith('0') || primerNumero.startsWith('-0')) {
        if(numerostring === '.') {
            return setPrimerNumero(primerNumero + numerostring);
        }

        if(numerostring === '0' && primerNumero.includes('.')) {
            return setPrimerNumero(primerNumero + numerostring);
        }
        //evaluar que no se pueda agregar un 0 al inicio despues de poner otro numero
        if(numerostring !==('0') && !primerNumero.includes('.')) {
            return setPrimerNumero(numerostring);
        }
        //evitar el 000.00
         if(numerostring === '0' && !primerNumero.includes('.')) {
            return setPrimerNumero(primerNumero);
       }
       return setPrimerNumero(primerNumero + numerostring);
    }
       setPrimerNumero(primerNumero + numerostring);
};
    return{
        formula,
        primerNumero,
        segundoNumero,

        hacernu,
        eliminar,
        numerosPyN,
    }


}

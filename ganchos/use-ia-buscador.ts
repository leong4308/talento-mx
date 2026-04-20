import { useState, useMemo } from "react";
import { Neurona } from "@/biblioteca/ia/neurona";

/**
 * Gancho para simular el procesamiento de una neurona en el buscador
 */
export function useIABuscador() {
    // Creamos una neurona que recibe 3 entradas (longitud texto, palabras clave, rapidez)
    const neurona = useMemo(() => new Neurona(3), []);
    const [salida, setSalida] = useState(0);
    const [estaPensando, setEstaPensando] = useState(false);
    const [entradas, setEntradas] = useState<number[]>([0, 0, 0]);

    const procesarBusqueda = (texto: string) => {
        if (!texto.trim()) {
            setSalida(0);
            setEntradas([0, 0, 0]);
            return;
        }

        setEstaPensando(true);

        // Simular un pequeño retraso de "pensamiento de la IA"
        setTimeout(() => {
            // Normalizamos las entradas para la neurona (valores entre 0 y 1)
            const longitud = Math.min(texto.length / 50, 1);
            const tieneKeyword = /ayuda|urgente|profesional|renta|busco/.test(texto.toLowerCase()) ? 1 : 0;
            const palabras = texto.split(" ").length / 10;

            const nuevasEntradas = [longitud, tieneKeyword, palabras];
            const resultado = neurona.activar(nuevasEntradas);

            setEntradas(nuevasEntradas);
            setSalida(resultado);
            setEstaPensando(false);
        }, 300);
    };

    return {
        salida,
        estaPensando,
        procesarBusqueda,
        pesos: neurona.getPesos(),
        sesgo: neurona.getSesgo(),
        entradas
    };
}

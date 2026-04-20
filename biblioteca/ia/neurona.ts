/**
 * Una neurona artificial básica (Perceptrón)
 * Es la unidad fundamental para construir una red neuronal.
 */
export class Neurona {
    private pesos: number[];
    private sesgo: number;
    private tasaAprendizaje: number = 0.01;

    constructor(numEntradas: number) {
        // Inicializamos con pesos aleatorios entre -1 y 1
        this.pesos = Array.from({ length: numEntradas }, () => Math.random() * 2 - 1);
        this.sesgo = Math.random() * 2 - 1;
    }

    /**
     * Función de activación Sigmoide
     * Aplana el resultado entre 0 y 1
     */
    private sigmoide(x: number): number {
        return 1 / (1 + Math.exp(-x));
    }

    /**
     * Procesa las entradas y devuelve una salida
     */
    activar(entradas: number[]): number {
        if (entradas.length !== this.pesos.length) {
            throw new Error(`Se esperaban ${this.pesos.length} entradas, pero se recibieron ${entradas.length}`);
        }

        // Suma ponderada: (entrada1 * peso1) + (entrada2 * peso2) ... + sesgo
        const sumaPonderada = entradas.reduce(
            (suma, entrada, i) => suma + entrada * this.pesos[i],
            this.sesgo
        );

        return this.sigmoide(sumaPonderada);
    }

    /**
     * Método simple de entrenamiento para una sola neurona
     */
    entrenar(entradas: number[], objetivo: number) {
        const salida = this.activar(entradas);
        const error = objetivo - salida;

        // Ajustamos los pesos basados en el error
        this.pesos = this.pesos.map((peso, i) => peso + error * entradas[i] * this.tasaAprendizaje);
        this.sesgo += error * this.tasaAprendizaje;

        return error;
    }

    // Getters para inspección
    getPesos() { return [...this.pesos]; }
    getSesgo() { return this.sesgo; }
}

import { Injectable } from '@angular/core';

interface CategoriaPalabras {
  nombre: string;
  palabras: string[];
}
@Injectable({
  providedIn: 'root'
})
export class AhorcadoService {
  private palabrasPorCategoria: CategoriaPalabras[] = [
    {
      nombre: "Lenguajes de Programación",
      palabras: ['JAVASCRIPT', 'TYPESCRIPT', 'PYTHON', 'VISUAL BASIC', 'JAVA', 'RUST', 'RUBY', 'SCALA']
    },
    {
      nombre: "Futbolistas Famosos",
      palabras: ["MESSI", "RONALDO", "NEYMAR", "MBAPPE", "SALAH", "MARADONA", "PELE", "ZIDANE", "CRUYFF"]
    },
    {
      nombre: "Animales",
      palabras: ["PERRO", "GATO", "LEON", "TIGRE", "ELEFANTE", "JIRAFA", "MONO", "CEBRA", "OSO", "LOBO"]
    }
    
  ];
  palabraSecreta: string = '';
  palabraOculta: string = '';
  intentosRestantes: number = 6; //  Número de intentos permitidos
  letrasIngresadas: string[] = [];
  public categoria: string = ' '; 
  constructor() {
    this.nuevaPalabra();
  }

  nuevaPalabra(): void {
    const indiceCategoria = Math.floor(Math.random() * this.palabrasPorCategoria.length);
    const categoriaSeleccionada = this.palabrasPorCategoria[indiceCategoria];

    // Asignar el nombre de la categoría seleccionada
    this.categoria = categoriaSeleccionada.nombre;

    // 2. Seleccionar una palabra al azar de la categoría seleccionada
    const indicePalabra = Math.floor(Math.random() * categoriaSeleccionada.palabras.length);
    this.palabraSecreta = categoriaSeleccionada.palabras[indicePalabra];
    this.palabraOculta = '_'.repeat(this.palabraSecreta.length);
    this.intentosRestantes = 6;
    this.letrasIngresadas = [];
  }

  adivinarLetra(letra: string): boolean {
    letra = letra.toUpperCase();
    if (this.letrasIngresadas.includes(letra)) {
      return false; //  La letra ya fue ingresada
    }

    this.letrasIngresadas.push(letra);
    let acierto = false;
    let nuevaPalabraOcultaArray = this.palabraOculta.split('');
    for (let i = 0; i < this.palabraSecreta.length; i++) {
      if (this.palabraSecreta[i] === letra) {
        nuevaPalabraOcultaArray[i] = letra;
        acierto = true;
      }
    }
    this.palabraOculta = nuevaPalabraOcultaArray.join('');
    if (!acierto) {
      this.intentosRestantes--;
    }
    return acierto;
  }

  juegoTerminado(): boolean {
    return this.intentosRestantes === 0 || this.palabraOculta === this.palabraSecreta;
  }

  gano(): boolean {
    return this.palabraOculta === this.palabraSecreta;
  }
}
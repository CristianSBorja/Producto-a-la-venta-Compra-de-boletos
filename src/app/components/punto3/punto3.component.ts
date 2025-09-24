import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel
import { AhorcadoService } from '../../services/ahorcado.services'; // Verifica la ruta

@Component({
  selector: 'app-punto3',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule 
  ],
  templateUrl: './punto3.component.html',
  styleUrls: ['./punto3.component.css'],
  providers: [AhorcadoService] 
})
export class Punto3Component implements OnInit {
  imagenesAhorcado: string[] = [
    'assets/ahorcado0.png', 
    'assets/ahorcado1.png',
    'assets/ahorcado2.png',
    'assets/ahorcado3.png',
    'assets/ahorcado4.png',
    'assets/ahorcado5.png',
    'assets/ahorcado6.png'
  ];
  mostrarModal = false;
  mensajeModal = '';
  letraIngresada: string = ''; 

  letrasAbecedario: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  
  constructor(public ahorcadoService: AhorcadoService) { }

  ngOnInit(): void {
    console.log('Punto3Component inicializado. Palabra secreta:', this.ahorcadoService.palabraSecreta); // Ayuda para depurar
  }

  // Método llamado al intentar adivinar "input"
  adivinar(): void {
    console.log('Intento adivinar con input:', this.letraIngresada); // Depuración
    // Validar que sea una sola letra y que el juego no haya terminado
    if (this.letraIngresada &&
        this.letraIngresada.length === 1 &&
        /^[a-zA-Z]$/.test(this.letraIngresada) && 
        !this.ahorcadoService.juegoTerminado())
    {
      this.procesarIntento(this.letraIngresada.toUpperCase());
      this.letraIngresada = ''; // Limpia el input
    } else if (this.ahorcadoService.juegoTerminado()) {
        console.warn('El juego ya ha terminado. Inicia una nueva partida.');
    } else if (!/^[a-zA-Z]$/.test(this.letraIngresada)) {
        console.warn('Entrada inválida. Ingresa una sola letra.');
        this.letraIngresada = ''; // Limpia input inválido
    }
  }

  // Método llamado al hacer clic en un botón de letra (si los usas)
  adivinarDesdeBoton(letra: string): void {
    console.log('Intento adivinar con botón:', letra); // Depuración
    if (!this.ahorcadoService.juegoTerminado() && /^[a-zA-Z]$/.test(letra)) {
        this.procesarIntento(letra.toUpperCase()); // Asume que la letra ya está validada 
    } else {
        console.warn('Intento inválido desde botón o juego terminado.');
    }
  }

  // Lógica central 
  private procesarIntento(letra: string): void {
    if (this.ahorcadoService.letrasIngresadas.includes(letra)) {
        console.log(`Letra '${letra}' ya fue intentada.`);
        return;
    }

    this.ahorcadoService.adivinarLetra(letra);
    this.verificarFinJuego(); 
  }

  // Comprueba el estado del juego y muestra el modal si es necesario
  private verificarFinJuego(): void {
    if (this.ahorcadoService.juegoTerminado()) {
      this.mostrarModal = true;
      this.mensajeModal = this.ahorcadoService.gano()
        ? '¡Felicidades, ganaste!'
        : `¡Perdiste! La palabra era: ${this.ahorcadoService.palabraSecreta}`;
      console.log('Juego terminado:', this.mensajeModal); // Depuración
    }
  }

  // Calcula la imagen a mostrar según los intentos restantes
  get imagenAhorcadoActual(): string {
    // Índice los intentos
    const index = 6 - this.ahorcadoService.intentosRestantes;
    const clampedIndex = Math.max(0, Math.min(index, this.imagenesAhorcado.length - 1));
    return this.imagenesAhorcado[clampedIndex];
  }

  nuevaPartida(): void {
    console.log('Iniciando nueva partida...'); // Depuración
    this.ahorcadoService.nuevaPalabra();
    this.mostrarModal = false;
    this.letraIngresada = '';
    console.log('Nueva palabra secreta:', this.ahorcadoService.palabraSecreta); // Depuración
  }

  // Deshabilita botones de letras ya usadas (si aplica)
  fueLetraIngresada(letra: string): boolean {
    return this.ahorcadoService.letrasIngresadas.includes(letra.toUpperCase());
  }
}

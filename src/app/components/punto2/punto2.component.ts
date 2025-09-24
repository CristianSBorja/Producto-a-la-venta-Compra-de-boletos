import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  img: string;
  precio: number;
  carritoItemId?: number;
}

@Component({
  selector: 'app-punto2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto2.component.html',
  styleUrls: ['./punto2.component.css']
})
export class Punto2Component implements OnInit {
  productos: Producto[] = [
    {id: 1, nombre: 'Notebook Asus 13L', descripcion: 'Disco 40GB, 15 pulgadas', img: 'assets/producto01.jpg', precio: 1000000 },
    {id: 2, nombre: 'Monitor LG 14', descripcion: 'Monitor para Juegos LG UltraGear FHD de 27" con Resolución de 1 Ms y 165 Hz, Procesador AMD FreeSync™ Premium y Estabilizador de Color Negro (1920 x 1080)', img: 'assets/producto02.jpg', precio: 250000 },
    {id: 3, nombre: 'Teclado Gamer Cybertel', descripcion: 'Iluminación LED con Luces en Arcoiris (Rainbow).', img: 'assets/producto03.jpg', precio: 175000 },
    {id: 4, nombre: 'Mouse Inalámbrico', descripcion: 'Bluetooth Recargable LED Silencioso Delgado Ratón', img: 'assets/producto04.jpg', precio: 50000 },
    {id: 5, nombre: 'Webcam Full HD', descripcion: 'Cámara web Logitech C920n negra Full HD 1080P cámara web streaming', img: 'assets/producto05.jpg', precio: 200000 },
    {id: 6, nombre: 'Auriculares Bluetooth', descripcion: 'Auriculares Bluetooth sobre la oreja, tiempo de reproducción de 65 horas', img: 'assets/producto06.jpg', precio: 90000 },
    {id: 7, nombre: 'Disco 1TB', descripcion: 'Disco duro interno Western Digital SH20D70231 1 TB 3,5 pulgadas WD10EZEX', img: 'assets/producto07.jpg', precio: 170000 },
    {id: 8, nombre: 'Impresora Multifunción', descripcion: 'Impresora Multifuncion Deskjet Ad 2875 Wifi', img: 'assets/producto08.jpg', precio: 600000 },
    {id: 9, nombre: 'Silla Ergonómica Oficina', descripcion: 'Sillas de oficina de cuero sintético con respaldo alto con ruedas y brazos altura ajustable', img: 'assets/producto09.jpg', precio: 704000 },
  ];

  carrito: Producto[] = [];
  mostrarCarrito = false;
  totalCarrito = 0;
  private nextCarritoItemId: number = 1; // Contador para el ID único de cada item en el carrito

  constructor() { }

  ngOnInit(): void {
    
  }

  agregarAlCarrito(producto: Producto): void {
    // nueva instancia del producto para el carrito con un ID único
    const productoEnCarrito: Producto = {
      ...producto, // Se copia todas las propiedades del producto original
      carritoItemId: this.nextCarritoItemId++ // Se asigna un ID único y lo incrementamos
    };
    this.carrito.push(productoEnCarrito);
    this.calcularTotalCarrito();
    console.log(`Producto "${productoEnCarrito.nombre}" (Item ID: ${productoEnCarrito.carritoItemId}) agregado al carrito.`);
  }

  calcularTotalCarrito(): void {
    this.totalCarrito = parseFloat(this.carrito.reduce((sum, producto) => sum + producto.precio, 0).toFixed(2));
  }

  abrirModalCarrito(): void {
    this.mostrarCarrito = true;
  }

  cerrarModalCarrito(): void {
    this.mostrarCarrito = false;
  }

  realizarPago(): void {
    if (this.carrito.length === 0) {
      return;
    }
    console.log('Procesando pago por un total de:', this.totalCarrito);
    // Simulación: Limpiar carrito y cerrar modal después del "pago"
    this.limpiarCarritoInterno(); // Reutilizamos la lógica de limpiar
    this.cerrarModalCarrito();
    alert('¡Pago realizado con éxito!');
  }

 
  vaciarCarrito(): void {
    //Preguntar al usuario si está seguro
    if (this.carrito.length > 0 && confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      this.limpiarCarritoInterno();
      console.log('Carrito vaciado por el usuario.');
     
    } else if (this.carrito.length === 0) {
        console.log('El carrito ya está vacío.');
    }
  }

  
  private limpiarCarritoInterno(): void {
      this.carrito = [];
      this.calcularTotalCarrito(); // Recalcula el total (será 0)
  }

 
}

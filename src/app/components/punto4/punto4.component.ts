import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Boleto, Categoria } from '../../models/boleto.model'; 
import { BoletoService } from '../../services/boleto.service'; 
import { DataTablesModule, } from 'angular-datatables'; 
import { Subject } from 'rxjs'; 
import { Config } from 'datatables.net';



@Component({
  selector: 'app-punto4',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTablesModule], 
  templateUrl: './punto4.component.html',
  styleUrls: ['./punto4.component.css']
})
export class Punto4Component  implements OnInit, OnDestroy {
  dtOptions: Config = {};
  dtTrigger: Subject<any> = new Subject<any>();
  boletoActual: Boleto;
  boletosVendidos: Boleto[] = [];
  categorias: Categoria[] = [];
  precioFinalCalculado: number | null = null;
  resumenVentas: { [key: string]: { cantidad: number, total: number } } = {};
  totalGeneralVentas: number = 0;
  mostrarTabla: boolean = true;


  // // Para poder usar Object.keys en la plantilla HTML
  objectKeys = Object.keys;

  constructor(private boletoService: BoletoService) {
    
    this.boletoActual = this.inicializarBoleto();
  }

  ngOnInit(): void {
    this.categorias = this.boletoService.getCategorias();
    this.cargarBoletosYResumen();

   
    this.dtOptions = {
      pagingType: 'full_numbers', 
      pageLength: 10,            
      // responsive: true,          
      language: { url: 'https://cdn.datatables.net/plug-ins/1.10.25/i18n/Spanish.json' }, // Idioma español (usando HTTPS)
      destroy: true
    };
  }

  inicializarBoleto(): Boleto {
    
    return {
      dni: '',
      precio: 0,
      categoriaTurista: null, 
      fechaCompra: new Date(), 
      email: ''
    };
  }

  calcularYMostrarPrecioFinal(): void {
    console.log('--- Calculando Precio Final (Componente) ---'); // Log inicio
    console.log('Precio Base Input:', this.boletoActual.precio);
    console.log('Categoría Input:', this.boletoActual.categoriaTurista);
    if (this.boletoActual.precio > 0 && this.boletoActual.categoriaTurista !== null && this.boletoActual.categoriaTurista !== 0) { 
      console.log('Llamando al servicio BoletoService.calcularPrecioFinal...');
      this.precioFinalCalculado = this.boletoService.calcularPrecioFinal(
        this.boletoActual.precio,
        this.boletoActual.categoriaTurista
      );
      console.log('Resultado del servicio:', this.precioFinalCalculado);
    } else {
      console.log('Condiciones no cumplidas (precio <= 0 o categoría no seleccionada).');
      this.precioFinalCalculado = null; // Oculta el precio si falta información
    }
    console.log('this.precioFinalCalculado (para mostrar):', this.precioFinalCalculado);
  console.log('------------------------------------------'); // Log fin
  }

  registrarVenta(): void {
    
    if (!this.boletoActual.dni || !this.boletoActual.precio || !this.boletoActual.categoriaTurista  || this.boletoActual.categoriaTurista === 0 || !this.boletoActual.email) { // Validar que no sea 0 tampoco
      alert('Por favor, complete todos los campos obligatorios.');
      return;
    }
    console.log('[Component.registrarVenta] Estado de boletoActual ANTES de copiar:', JSON.stringify(this.boletoActual)); // <-- LOG 1
    if (this.precioFinalCalculado === null) {
        
        this.calcularYMostrarPrecioFinal();
    }

    // Creamos una copia para no modificar el objeto del formulario directamente
    const nuevoBoleto: Boleto = { ...this.boletoActual };
    console.log('[Component.registrarVenta] Copia creada (nuevoBoleto):', JSON.stringify(nuevoBoleto)); // <-- LOG 2

    this.boletoService.registrarBoleto(nuevoBoleto);
    this.cargarBoletosYResumen(); 
    this.boletoActual = this.inicializarBoleto(); 
    this.precioFinalCalculado = null; 
  }

  cargarBoletosYResumen(): void {
    console.log("Cargando boletos y resumen...");
    this.boletosVendidos = this.boletoService.getBoletos();
    this.resumenVentas = this.boletoService.getResumenPorCategoria();
    this.totalGeneralVentas = this.boletoService.getTotalGeneral();
     // Forzar re-renderizado usando *ngIf
     this.mostrarTabla = false;
     console.log("mostrarTabla = false"); // Log


    // Dispara el trigger solo la primera vez que se cargan datos en la tabla.
    // Para actualizaciones posteriores con datos del lado del cliente,
    // Angular actualiza el *ngFor y DataTables generalmente lo detecta.
    // Si encuentras problemas con la actualización de la tabla después de añadir
    // un boleto, podrías necesitar un enfoque más avanzado con la API de DataTables
    // para redibujar (rerender), pero prueba primero esta forma simple.
    if (!this.dtTrigger.closed) {
      // Usamos setTimeout para asegurar que Angular haya renderizado el *ngFor
      // antes de que DataTables intente inicializarse sobre la tabla.
      setTimeout(() => {
        this.dtTrigger.next(null);
      }, 0);
    }
  }
  // Método para manejar el cambio de fecha desde el input
  onFechaChange(event: string | null): void {
    if (event) {
      
      this.boletoActual.fechaCompra = new Date(event + 'T00:00:00');
    } else {
     
      this.boletoActual.fechaCompra = new Date(); 
    }
    console.log('Fecha cambiada a:', this.boletoActual.fechaCompra); // Para depurar
  }

  //Método para formatear categoría en la tabla (alternativa a un pipe personalizado)
  getNombreCategoria(id: number | null): string { 
    if (id === null) return 'Desconocida';

    return this.categorias.find(cat => cat.id === id)?.nombre || 'Desconocida';
  }
  // Helper público para calcular precio final en la tabla
  public calcularPrecioFinalParaTabla(boleto: Boleto): number {
    // Llama al método del servicio (que es privado)
    return this.boletoService.calcularPrecioFinal(boleto.precio, boleto.categoriaTurista);
  }

  
  public getNombreCategoriaPorKey(key: string): string {
    const categoriaEncontrada = this.categorias.find(cat => cat.nombre.toLowerCase() === key.toLowerCase());
    return categoriaEncontrada ? categoriaEncontrada.nombre : key; 
  }
  ngOnDestroy(): void {
    
    this.dtTrigger.unsubscribe();
  }
}

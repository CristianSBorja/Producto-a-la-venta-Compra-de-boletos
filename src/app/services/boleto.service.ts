import { Injectable } from '@angular/core';
import { Boleto, Categoria } from '../models/boleto.model'; // Asegúrate que la ruta sea correcta

@Injectable({
  providedIn: 'root'
})
export class BoletoService {
  private boletos: Boleto[] = [];
  private categorias: Categoria[] = [
    { id: 1, nombre: 'Menor' },
    { id: 2, nombre: 'Adulto' },
    { id: 3, nombre: 'Jubilado' }
  ];

  constructor() { }

  getBoletos(): Boleto[] {
    // Devuelve una copia para evitar mutaciones externas
    return [...this.boletos];
  }

  getCategorias(): Categoria[] {
    return this.categorias;
  }

  registrarBoleto(boleto: Boleto): void {
    console.log('[Service.registrarBoleto] Recibido:', JSON.stringify(boleto)); // <-- LOG 3
    // Calculamos el precio final antes de guardar
    boleto.precioFinal = this.calcularPrecioFinal(boleto.precio, boleto.categoriaTurista);
    boleto.categoriaTurista = Number(boleto.categoriaTurista);
    console.log('[Service.registrarBoleto] Boleto con precioFinal calculado:', JSON.stringify(boleto)); // <-- LOG 4
    this.boletos.push(boleto);
    console.log('Boletos registrados:', this.boletos); // Para depuración
  }

  calcularPrecioFinal(precioBase: number, categoriaId: number| null): number {
    console.log('--- Calculando Precio Final (Servicio) ---');
    console.log('Recibido - Precio Base:', precioBase, 'Categoría ID:', categoriaId);
    if (!precioBase || !categoriaId) {
        console.log('Devolviendo 0 (sin precio base o categoría inválida)');
        return 0; 
    }
    const categoriaIdNumerica = Number(categoriaId);
    let descuento = 0;
    switch (categoriaIdNumerica) {
      case 1: // Menor
        descuento = 0.35;
        console.log('Aplicando descuento Menor (35%)');
        break;
      case 3: // Jubilado
        descuento = 0.50;
        console.log('Aplicando descuento Jubilado (50%)');
        break;
      case 2: // Adulto
      default:
        descuento = 0;
        console.log('Sin descuento (Adulto o default)');
        break;
    }
    const precioFinal = precioBase * (1 - descuento);
    console.log('Precio Final calculado:', precioFinal);
    console.log('---------------------------------------');
    return precioFinal;
  }

  // --- Métodos para Resumen ---

  getResumenPorCategoria(): { [key: string]: { cantidad: number, total: number } } {
    const resumen: { [key: string]: { cantidad: number, total: number } } = {};

    this.categorias.forEach(cat => {
        resumen[cat.nombre] = { cantidad: 0, total: 0 };
    });


    this.boletos.forEach(boleto => {
      console.log('[Service.getResumen] Procesando boleto:', JSON.stringify(boleto)); // <-- LOG 5
      const categoriaNombre = this.categorias.find(cat => cat.id === boleto.categoriaTurista)?.nombre || 'Desconocida';
       if (resumen[categoriaNombre]) { 
            resumen[categoriaNombre].cantidad++;
            console.log(`[Service.getResumen] Sumando ${boleto.precioFinal ?? 0} a categoría ${categoriaNombre}`); // <-- LOG 6
            resumen[categoriaNombre].total += boleto.precioFinal ?? 0; //precioFinal calculado
       }
    });

    return resumen;
  }

  getTotalGeneral(): number {
    return this.boletos.reduce((sum, boleto) => sum + (boleto.precioFinal ?? 0), 0);
  }

  // añadir métodos para eliminar o actualizar si fueran necesarios o que el profe se le ocurra xD (CRUD completo)
  // eliminarBoleto(dni: string): void { ... }
  // actualizarBoleto(boletoActualizado: Boleto): void { ... }
}

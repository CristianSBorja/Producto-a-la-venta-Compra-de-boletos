// src/app/models/boleto.model.ts (Crea esta carpeta y archivo si no existen)
export interface Boleto {
    dni: string;
    precio: number;
    categoriaTurista: number | null; 
    fechaCompra: Date;
    email: string;
    precioFinal?: number; 
  }
  
  export interface Categoria {
      id: number;
      nombre: string;
  }
  
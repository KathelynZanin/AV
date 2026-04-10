export class Aeronave {
  codigo: string;
  modelo: string;
  tipo: string;
  capacidade: number;
  alcance: number;

  pecas: any[] = [];
  etapas: any[] = [];
  testes: any[] = [];

  constructor(
    codigo: string,
    modelo: string,
    tipo: string,
    capacidade: number,
    alcance: number
  ) {
    this.codigo = codigo;
    this.modelo = modelo;
    this.tipo = tipo;
    this.capacidade = capacidade;
    this.alcance = alcance;
  }
}


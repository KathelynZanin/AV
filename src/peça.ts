import { TipoPeça, StatusPeça } from "./enums";

export class Peça {
  nome: string;
  tipo: TipoPeça;
  fornecedor: string;
  status: StatusPeça;

  constructor(
    nome: string,
    tipo: TipoPeça,
    fornecedor: string,
    status: StatusPeça
  ) {
    this.nome = nome;
    this.tipo = tipo;
    this.fornecedor = fornecedor;
    this.status = status;
  }
  atualizarStatus(novoStatus: StatusPeça) {
  this.status = novoStatus;
}
}


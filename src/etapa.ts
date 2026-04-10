import { StatusEtapa } from "./enums";

export class Etapa {
  nome: string;
  prazo: string;
  status: StatusEtapa;
  responsaveis: number[]; // IDs dos funcionários

  constructor(
    nome: string,
    prazo: string,
    status: StatusEtapa = StatusEtapa.PENDENTE,
    responsaveis: number[] = []
  ) {
    this.nome = nome;
    this.prazo = prazo;
    this.status = status;
    this.responsaveis = responsaveis;
  }

  // ▶️ Iniciar etapa
  iniciar() {
    if (this.status !== StatusEtapa.PENDENTE) {
      console.log("❌ Etapa não pode ser iniciada!");
      return;
    }

    this.status = StatusEtapa.EM_ANDAMENTO;
  }

  // ✅ Finalizar etapa
  finalizar() {
    if (this.status !== StatusEtapa.EM_ANDAMENTO) {
      console.log("❌ Etapa precisa estar EM ANDAMENTO!");
      return;
    }

    this.status = StatusEtapa.CONCLUIDA;
  }

  // 👤 Adicionar responsável
  adicionarResponsavel(idFuncionario: number) {
    if (this.responsaveis.includes(idFuncionario)) {
      console.log("⚠️ Funcionário já vinculado!");
      return;
    }

    this.responsaveis.push(idFuncionario);
  }

  // 📋 Listar responsáveis
  listarResponsaveis(funcionarios: any[]) {
    if (this.responsaveis.length === 0) {
      console.log("⚠️ Nenhum responsável.");
      return;
    }

    console.log("Responsáveis:");
    this.responsaveis.forEach(id => {
      let f = funcionarios.find(f => f.id === id);
      if (f) {
        console.log(`- ${f.nome}`);
      }
    });
  }
}
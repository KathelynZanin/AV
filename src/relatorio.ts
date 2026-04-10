import * as fs from "fs";
import { funcionarios } from "./index"; // se precisar acessar nomes

export function gerarRelatorio(aeronave: any) {
  let relatorio = "";

  let dataEntrega = new Date().toLocaleDateString();

  relatorio += "========== RELATÓRIO FINAL ==========\n\n";

  // ✈️ DADOS DA AERONAVE
  relatorio += "DADOS DA AERONAVE\n";
  relatorio += `Código: ${aeronave.codigo}\n`;
  relatorio += `Modelo: ${aeronave.modelo}\n`;
  relatorio += `Tipo: ${aeronave.tipo}\n`;
  relatorio += `Capacidade: ${aeronave.capacidade}\n`;
  relatorio += `Alcance: ${aeronave.alcance}\n`;
  relatorio += `Cliente: ${aeronave.cliente}\n`;
  relatorio += `Data de entrega: ${dataEntrega}\n\n`;

  // 🔧 PEÇAS
  relatorio += "PEÇAS UTILIZADAS\n";

  if (aeronave.pecas.length === 0) {
    relatorio += "Nenhuma peça cadastrada\n";
  } else {
    aeronave.pecas.forEach((p: any) => {
      relatorio += `- ${p.nome} | Tipo: ${p.tipo} | Status: ${p.status}\n`;
    });
  }

  relatorio += "\n";

  // 🏗️ ETAPAS
  relatorio += "ETAPAS DE PRODUÇÃO\n";

  if (aeronave.etapas.length === 0) {
    relatorio += "Nenhuma etapa cadastrada\n";
  } else {
    aeronave.etapas.forEach((e: any) => {
      let nomes = e.responsaveis
        ?.map((id: number) => {
          let f = funcionarios.find(func => func.id === id);
          return f ? f.nome : "Desconhecido";
        })
        .join(", ");

      relatorio += `- ${e.nome}\n`;
      relatorio += `  Prazo: ${e.prazo}\n`;
      relatorio += `  Status: ${e.status}\n`;
      relatorio += `  Responsáveis: ${nomes || "Nenhum"}\n`;
    });
  }

  relatorio += "\n";

  // 🧪 TESTES
  relatorio += "TESTES REALIZADOS\n";

  if (!aeronave.testes || aeronave.testes.length === 0) {
    relatorio += "Nenhum teste registrado\n";
  } else {
    aeronave.testes.forEach((t: any) => {
      relatorio += `- Tipo: ${t.tipo} | Resultado: ${t.resultado}\n`;
    });
  }

  relatorio += "\n=====================================\n";

  // 💾 SALVAR ARQUIVO
  fs.writeFileSync(
    `relatorio_${aeronave.codigo}.txt`,
    relatorio
  );

  console.log("✅ Relatório gerado com sucesso!");
}
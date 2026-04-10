import promptSync from "prompt-sync";
import { Funcionario } from "./funcionario";
import {
  NivelPermissao,
  TipoAeronave,
  TipoPeça,
  StatusPeça,
  StatusEtapa,
  TipoTeste,
  ResultadoTeste
} from "./enums";
import { gerarRelatorio } from "./relatorio";
import { Peça } from "./peça";
import * as fs from "fs";
import { Etapa } from "./etapa";

const prompt = promptSync();

// =======================
// DADOS
// =======================

export let funcionarios: Funcionario[] = [];
let aeronaves: any[] = [];

// =======================
// FUNCIONÁRIOS (ARQUIVO)
// =======================

function salvarFuncionarios() {
  fs.writeFileSync("funcionarios.txt", JSON.stringify(funcionarios, null, 2));
}

function carregarFuncionarios() {
  if (fs.existsSync("funcionarios.txt")) {
    try {
      let dados = JSON.parse(fs.readFileSync("funcionarios.txt", "utf-8"));

      funcionarios = dados.map((f: any) =>
        new Funcionario(
          f.id,
          f.nome,
          f.usuario,
          f.senha,
          f.nivel,
          f.telefone,
          f.endereco
        )
      );
    } catch {
      funcionarios = [];
    }
  }
}

carregarFuncionarios();

if (funcionarios.length === 0) {
  funcionarios.push(
    new Funcionario(
      1,
      "Admin",
      "admin",
      "123",
      NivelPermissao.ADMINISTRADOR,
      "11999999999",
      "Empresa"
    )
  );
  salvarFuncionarios();
}

// =======================
// LOGIN
// =======================

let usuario = prompt("Usuário: ");
let senha = prompt("Senha: ");

let logado = funcionarios.find(f => f.autenticar(usuario, senha));

if (!logado) {
  console.log("Acesso negado!");
  process.exit();
}

console.log(`Login realizado! (${logado.nivel})`);

// =======================
// ARQUIVO AERONAVES
// =======================

function salvarDados() {
  reconstruirAeronaves();
  fs.writeFileSync("aeronaves.txt", JSON.stringify(aeronaves, null, 2));
}

function carregarDados() {
  if (fs.existsSync("aeronaves.txt")) {
    try {
      aeronaves = JSON.parse(fs.readFileSync("aeronaves.txt", "utf-8"));
    } catch {
      aeronaves = [];
    }
  }
}

function reconstruirAeronaves() {
  aeronaves = aeronaves.map(a => ({
    ...a,

    // 🔧 RECONSTRUIR PEÇAS (ESSENCIAL)
    pecas: (a.pecas || []).map((p: any) =>
      new Peça(p.nome, p.tipo, p.fornecedor, p.status)
    ),

    // 🧪 testes continuam normal (não tem classe)
    testes: a.testes || [],

    // 🏗️ RECONSTRUIR ETAPAS (você já tinha)
    etapas: (a.etapas || []).map((e: any) =>
      new Etapa(e.nome, e.prazo, e.status, e.responsaveis || [])
    )
  }));
}

carregarDados();
reconstruirAeronaves();

// =======================
// MENU
// =======================

while (true) {
  console.log("\n=== SISTEMA AEROCODE ===");

  let opcoes: { numero: string; texto: string }[] = [];
  let contador = 1;

  if (logado.nivel === NivelPermissao.ADMINISTRADOR) {
    opcoes.push({ numero: String(contador++), texto: "Cadastrar Aeronave" });
    opcoes.push({ numero: String(contador++), texto: "Cadastrar funcionário" });
  }

  opcoes.push({ numero: String(contador++), texto: "Listar Aeronaves" });
  opcoes.push({ numero: String(contador++), texto: "Gerar Relatório" });

  if (
    logado.nivel === NivelPermissao.ADMINISTRADOR ||
    logado.nivel === NivelPermissao.ENGENHEIRO
  ) {
    opcoes.push({ numero: String(contador++), texto: "Atualizar status da peça" });
    opcoes.push({ numero: String(contador++), texto: "Cadastrar peça" });
    opcoes.push({ numero: String(contador++), texto: "Gerenciar etapas" });
    opcoes.push({ numero: String(contador++), texto: "Gerenciar testes" });
  }

  opcoes.push({ numero: String(contador++), texto: "Sair" });

  opcoes.forEach(op => console.log(`${op.numero} - ${op.texto}`));

  let opcao = prompt("Escolha: ");
  let escolha = opcoes.find(op => op.numero === opcao);

  if (!escolha) {
    console.log("❌ Opção inválida!");
    continue;
  }

  // =======================
  // CADASTRAR AERONAVE
  // =======================

  if (escolha.texto === "Cadastrar Aeronave") {
    let codigo = prompt("Código: ");
    if (aeronaves.find(a => a.codigo === codigo)) {
      console.log("❌ Código já existe!");
      continue;
    }

    console.log("Modelo da aeronave:");
console.log("1 - Boeing 737");
console.log("2 - Airbus A320");
console.log("3 - Embraer E195");
console.log("4 - F-16");
console.log("5 - KC-390");

let modeloInput = prompt("Escolha: ");
let modelo;

switch (modeloInput) {
  case "1":
    modelo = "Boeing 737";
    break;
  case "2":
    modelo = "Airbus A320";
    break;
  case "3":
    modelo = "Embraer E195";
    break;
  case "4":
    modelo = "F-16";
    break;
  case "5":
    modelo = "KC-390";
    break;
  default:
    console.log("❌ Opção inválida! Usando 'Desconhecido'");
    modelo = "Desconhecido";
}
    let cliente = prompt("Cliente: ");
    let capacidade = Number(prompt("Capacidade: "));
    let alcance = Number(prompt("Alcance: "));

    let tipo =
      prompt("1-COMERCIAL 2-MILITAR: ") === "1"
        ? TipoAeronave.COMERCIAL
        : TipoAeronave.MILITAR;

    let aeronave: any = {
      codigo,
      modelo,
      cliente,
      capacidade,
      alcance,
      tipo,
      pecas: [],
      etapas: [],
      testes: []
    };

    aeronaves.push(aeronave);
    salvarDados();
    reconstruirAeronaves();
    

    console.log("✅ Cadastrado!");
  }

  // =======================
  // CADASTRAR FUNCIONÁRIO
  // =======================

  else if (escolha.texto === "Cadastrar funcionário") {
    let id = funcionarios.length + 1;
    let nome = prompt("Nome: ");
    let usuario = prompt("Usuário: ");
    let senha = prompt("Senha: ");
    let telefone = prompt("Telefone: ");
    let endereco = prompt("Endereço: ");

    let nivel =
      prompt("1-ADMIN 2-ENG 3-OP: ") === "1"
        ? NivelPermissao.ADMINISTRADOR
        : NivelPermissao.ENGENHEIRO;

    funcionarios.push(
      new Funcionario(id, nome, usuario, senha, nivel, telefone, endereco)
    );

    salvarFuncionarios();
    console.log("✅ Funcionário cadastrado!");
  }

  // =======================
  // LISTAR
  // =======================

  else if (escolha.texto === "Listar Aeronaves") {
  if (aeronaves.length === 0) {
    console.log("⚠️ Nenhuma aeronave cadastrada.");
    continue;
  }

  console.log("\n=== LISTA DE AERONAVES ===");

  aeronaves.forEach((a, index) => {
    console.log(`\n[${index + 1}] Código: ${a.codigo}`);
    console.log(`Modelo: ${a.modelo || "N/A"}`);
    console.log(`Tipo: ${a.tipo || "N/A"}`);
    console.log(`Cliente: ${a.cliente || "N/A"}`);
    console.log(`Capacidade: ${a.capacidade || "N/A"}`);
    console.log(`Alcance: ${a.alcance || "N/A"}`);

    // 🔧 PEÇAS
    if (a.pecas && a.pecas.length > 0) {
      console.log("Peças:");
      a.pecas.forEach((p: any) => {
        console.log(`  - ${p.nome} (${p.tipo}) | ${p.status}`);
      });
    } else {
      console.log("Peças: Nenhuma");
    }

    // 🏗️ ETAPAS
    if (a.etapas && a.etapas.length > 0) {
      console.log("Etapas:");
      a.etapas.forEach((e: any) => {
        console.log(`  - ${e.nome} (${e.status})`);
      });
    } else {
      console.log("Etapas: Nenhuma");
    }

    // 🧪 TESTES
    if (a.testes && a.testes.length > 0) {
      console.log("Testes:");
      a.testes.forEach((t: any) => {
        console.log(`  - ${t.tipo} | ${t.resultado}`);
      });
    } else {
      console.log("Testes: Nenhum");
    }
  });
}

  // =======================
  // RELATÓRIO
  // =======================

  else if (escolha.texto === "Gerar Relatório") {
    let codigo = prompt("Código: ");
    let aeronave = aeronaves.find(a => a.codigo === codigo);

    if (aeronave) gerarRelatorio(aeronave);
  }



// =======================
// CADASTRAR PEÇA
// =======================

else if (escolha.texto === "Cadastrar peça") {
  let codigo = prompt("Código da aeronave: ");
  let aeronave = aeronaves.find(a => a.codigo === codigo);

  if (!aeronave) {
    console.log("❌ Aeronave não encontrada!");
    continue;
  }

  let nome = prompt("Nome da peça: ");

  console.log("Tipo:");
  console.log("1 - NACIONAL");
  console.log("2 - IMPORTADA");

  let tipoInput = prompt("Escolha: ");
  let tipo;

  if (tipoInput === "1") tipo = TipoPeça.NACIONAL;
  else if (tipoInput === "2") tipo = TipoPeça.IMPORTADA;
  else {
    console.log("❌ Tipo inválido!");
    continue;
  }

  let fornecedor = prompt("Fornecedor: ");

  let status = StatusPeça.EM_PRODUCAO;

  let peca = new Peça(nome, tipo, fornecedor, status);

  aeronave.pecas.push(peca);

  salvarDados();
  reconstruirAeronaves();

  console.log("✅ Peça cadastrada!");
}




/////peças

else if (escolha.texto === "Atualizar status da peça") {
  let codigo = prompt("Código da aeronave: ");
  let aeronave = aeronaves.find(a => a.codigo === codigo);

  if (!aeronave) {
    console.log("❌ Aeronave não encontrada!");
    continue;
  }

  if (!aeronave.pecas || aeronave.pecas.length === 0) {
    console.log("⚠️ Nenhuma peça cadastrada!");
    continue;
  }

  console.log("\nPeças:");
  aeronave.pecas.forEach((p: any, i: number) => {
    console.log(`[${i + 1}] ${p.nome} | ${p.status}`);
  });

  let index = Number(prompt("Escolha a peça: ")) - 1;

  if (isNaN(index) || index < 0 || index >= aeronave.pecas.length) {
    console.log("❌ Peça inválida!");
    continue;
  }

  console.log("\nNovo status:");
console.log("1 - EM PRODUÇÃO");
console.log("2 - EM TRANSPORTE");
console.log("3 - PRONTA");

let op = prompt("Escolha: ");
let novoStatus;

if (op === "1") novoStatus = StatusPeça.EM_PRODUCAO;
else if (op === "2") novoStatus = StatusPeça.EM_TRANSPORTE;
else if (op === "3") novoStatus = StatusPeça.PRONTA;
else {
  console.log("❌ Status inválido!");
  continue;
}

  // 👇 USANDO O MÉTODO DA CLASSE
  aeronave.pecas[index].atualizarStatus(novoStatus);

  salvarDados();
  reconstruirAeronaves();

  console.log("✅ Status atualizado!");
}





  // =======================
// ETAPAS
// =======================

else if (escolha.texto === "Gerenciar etapas") {
  let codigo = prompt("Código: ");
  let aeronave = aeronaves.find(a => a.codigo === codigo);

  if (!aeronave) {
    console.log("❌ Aeronave não encontrada!");
    continue;
  }

  while (true) {
    console.log("\n=== GERENCIAR ETAPAS ===");
    console.log("1 - Adicionar etapa");
    console.log("2 - Iniciar etapa");
    console.log("3 - Finalizar etapa");
    console.log("4 - Listar etapas");
    console.log("5 - Adicionar responsável");
    console.log("6 - Voltar");

    let op = prompt("Escolha: ");

    // ADICIONAR
    if (op === "1") {
      let nome = prompt("Nome: ");
      let prazo = prompt("Prazo: ");

      let etapa = new Etapa(nome, prazo);

      aeronave.etapas.push(etapa);
      salvarDados();
      reconstruirAeronaves();

      console.log("✅ Etapa adicionada!");
    }

    // INICIAR
    else if (op === "2") {
      if (aeronave.etapas.length === 0) {
        console.log("⚠️ Nenhuma etapa.");
        continue;
      }

      aeronave.etapas.forEach((e: any, i: number) => {
        console.log(`[${i + 1}] ${e.nome} - ${e.status}`);
      });

      let i = Number(prompt("Escolha: ")) - 1;

      if (isNaN(i) || i < 0 || i >= aeronave.etapas.length) {
        console.log("❌ Etapa inválida!");
        continue;
      }

      if (
        i > 0 &&
        aeronave.etapas[i - 1].status !== StatusEtapa.CONCLUIDA
      ) {
        console.log("❌ Finalize a etapa anterior!");
        continue;
      }

      aeronave.etapas[i].iniciar();
      salvarDados();
      reconstruirAeronaves();

      console.log("✅ Etapa iniciada!");
    }

    // FINALIZAR
    else if (op === "3") {
      if (aeronave.etapas.length === 0) {
        console.log("⚠️ Nenhuma etapa.");
        continue;
      }

      aeronave.etapas.forEach((e: any, i: number) => {
        console.log(`[${i + 1}] ${e.nome} - ${e.status}`);
      });

      let i = Number(prompt("Escolha: ")) - 1;

      if (isNaN(i) || i < 0 || i >= aeronave.etapas.length) {
        console.log("❌ Etapa inválida!");
        continue;
      }

      if (aeronave.etapas[i].status !== StatusEtapa.EM_ANDAMENTO) {
        console.log("❌ Precisa estar EM ANDAMENTO!");
        continue;
      }

      aeronave.etapas[i].finalizar();
      salvarDados();
      reconstruirAeronaves();

      console.log("✅ Etapa finalizada!");
    }

    // LISTAR
    else if (op === "4") {
      if (aeronave.etapas.length === 0) {
        console.log("⚠️ Nenhuma etapa.");
        continue;
      }

      aeronave.etapas.forEach((e: any, i: number) => {
        console.log(
          `[${i + 1}] ${e.nome} | Prazo: ${e.prazo} | Status: ${e.status}`
        );
      });
    }

    // ADICIONAR RESPONSÁVEL
    else if (op === "5") {
      if (aeronave.etapas.length === 0) {
        console.log("⚠️ Nenhuma etapa.");
        continue;
      }

      aeronave.etapas.forEach((e: any, i: number) => {
        console.log(`[${i + 1}] ${e.nome}`);
      });

      let i = Number(prompt("Etapa: ")) - 1;

      if (isNaN(i) || i < 0 || i >= aeronave.etapas.length) {
        console.log("❌ Etapa inválida!");
        continue;
      }

      let etapa = aeronave.etapas[i];

      console.log("\nFuncionários:");
      funcionarios.forEach(f => {
        console.log(`${f.id} - ${f.nome}`);
      });

      let id = Number(prompt("ID do funcionário: "));

      if (!funcionarios.find(f => f.id === id)) {
        console.log("❌ Funcionário não existe!");
        continue;
      }

      etapa.adicionarResponsavel(id);

      salvarDados();
      reconstruirAeronaves();

      console.log("✅ Responsável adicionado!");
    }

    // VOLTAR
    else if (op === "6") {
      break;
    }

    else {
      console.log("❌ Opção inválida!");
    }
  }
}

  // =======================
  // TESTES
  // =======================

  else if (escolha.texto === "Gerenciar testes") {
  let codigo = prompt("Código: ");
  let aeronave = aeronaves.find(a => a.codigo === codigo);

  if (!aeronave) {
    console.log("❌ Aeronave não encontrada!");
    continue;
  }

  while (true) {
    console.log("\n=== GERENCIAR TESTES ===");
    console.log("1 - Registrar teste");
    console.log("2 - Listar testes");
    console.log("3 - Voltar");

    let op = prompt("Escolha: ");

    // =====================
    // REGISTRAR
    // =====================
    if (op === "1") {
      console.log("Tipo de teste:");
      console.log("1 - ELÉTRICO");
      console.log("2 - HIDRÁULICO");
      console.log("3 - AERODINÂMICO");

      let tipoInput = prompt("Escolha: ");
      let tipo;

      if (tipoInput === "1") tipo = TipoTeste.ELETRICO;
      else if (tipoInput === "2") tipo = TipoTeste.HIDRAULICO;
      else if (tipoInput === "3") tipo = TipoTeste.AERODINAMICO;
      else {
        console.log("❌ Tipo inválido!");
        continue;
      }

      console.log("Resultado:");
      console.log("1 - APROVADO");
      console.log("2 - REPROVADO");

      let resultadoInput = prompt("Escolha: ");
      let resultado;

      if (resultadoInput === "1") resultado = ResultadoTeste.APROVADO;
      else if (resultadoInput === "2") resultado = ResultadoTeste.REPROVADO;
      else {
        console.log("❌ Resultado inválido!");
        continue;
      }

      aeronave.testes.push({ tipo, resultado });

      salvarDados();
      reconstruirAeronaves();
      

      console.log("✅ Teste registrado!");
    }

    // =====================
    // LISTAR
    // =====================
    else if (op === "2") {
      if (!aeronave.testes || aeronave.testes.length === 0) {
        console.log("⚠️ Nenhum teste registrado.");
        continue;
      }

      console.log("\n=== TESTES ===");

      aeronave.testes.forEach((t: any, i: number) => {
        console.log(
          `[${i + 1}] Tipo: ${t.tipo} | Resultado: ${t.resultado}`
        );
      });
    }

    // =====================
    // VOLTAR
    // =====================
    else if (op === "3") {
      break;
    }

    else {
      console.log("❌ Opção inválida!");
    }
  }
}

  // =======================
  // SAIR
  // =======================

  else if (escolha.texto === "Sair") {
    break;
  }
}
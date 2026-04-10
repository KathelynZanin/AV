import * as fs from "fs";
import { NivelPermissao } from "./enums";

export class Funcionario {
  id: number;
  nome: string;
  usuario: string;
  senha: string;
  nivel: NivelPermissao;
  telefone: string;
  endereco: string;

  constructor(
    id: number,
    nome: string,
    usuario: string,
    senha: string,
    nivel: NivelPermissao,
    telefone: string,
    endereco: string
  ) {
    this.id = id;
    this.nome = nome;
    this.usuario = usuario;
    this.senha = senha;
    this.nivel = nivel;
    this.telefone = telefone;
    this.endereco = endereco;
  }

  // 🔐 Autenticação
  autenticar(usuario: string, senha: string): boolean {
    return this.usuario === usuario && this.senha === senha;
  }

  // 💾 Salvar lista de funcionários
  static salvar(lista: Funcionario[]) {
    fs.writeFileSync("funcionarios.txt", JSON.stringify(lista, null, 2));
  }

  // 📂 Carregar funcionários
  static carregar(): Funcionario[] {
    if (!fs.existsSync("funcionarios.txt")) return [];

    try {
      let dados = JSON.parse(fs.readFileSync("funcionarios.txt", "utf-8"));

      return dados.map((f: any) => new Funcionario(
        f.id,
        f.nome,
        f.usuario,
        f.senha,
        f.nivel,
        f.telefone,
        f.endereco
      ));
    } catch {
      return [];
    }
  }
}
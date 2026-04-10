export enum TipoAeronave {
    COMERCIAL = "COMERCIAL",
    MILITAR = "MILITAR"                              
}

export enum TipoPeça {
    NACIONAL = "NACIONAL",
    IMPORTADA = "IMPORTADA"
}

export enum StatusPeça {
    EM_PRODUCAO = "EM_PRODUCAO",
    EM_TRANSPORTE = "EM_TRANSPORTE",
    PRONTA = "PRONTA"

}

export enum StatusEtapa {
  PENDENTE = "PENDENTE",
  EM_ANDAMENTO = "EM ANDAMENTO",
  CONCLUIDA = "CONCLUIDA"
}

export enum NivelPermissao {
    ADMINISTRADOR = "ADMINISTRADOR",
    ENGENHEIRO = "ENGENHEIRO",
    OPERADOR = "OPERADOR"   
}

export enum TipoTeste {
    ELETRICO = "ELÉTRICO",
    HIDRAULICO = "HIDRÁULICO",
    AERODINAMICO = "AERODINÂMICO",
}

export enum ResultadoTeste {
    APROVADO = "APROVADO",  
    REPROVADO = "REPROVADO"
}


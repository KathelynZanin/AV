 de Uso – Sistema AeroCode

Acesso ao Sistema
Ao iniciar o sistema, será solicitado usuário e senha.
Acesso padrão (primeiro uso):
Usuário: admin
Senha: 123
Esse usuário possui nível administrador e acesso completo ao sistema.

Funcionalidades do Sistema


	1. Cadastrar Aeronave
Permite registrar uma nova aeronave com código, modelo, cliente, capacidade, alcance e tipo (comercial ou militar).

	2. Cadastrar Funcionário
Disponível apenas para administrador. Permite adicionar novos funcionários com nome, usuário, senha, telefone, endereço e nível de permissão.

	3. Cadastrar Peça
Permite adicionar peças a uma aeronave, informando nome, tipo (nacional ou importada), fornecedor e status inicial.

	4. Listar Aeronaves
Exibe todas as aeronaves cadastradas com suas informações, incluindo peças, etapas e testes.

	5. Gerar Relatório
Gera um relatório detalhado de uma aeronave específica a partir do código.

	6. Atualizar Status da Peça
Permite alterar o status de uma peça (em produção, em transporte ou pronta).

	7. Gerenciar Etapas
Permite controlar o processo de produção:
	• Adicionar etapa
	• Iniciar etapa
	• Finalizar etapa
	• Listar etapas
	• Adicionar responsáveis
  
Regras:
	• Não é possível iniciar uma etapa sem concluir a anterior
	• Só é possível finalizar etapas que estão em andamento
  
	8. Gerenciar Testes
Permite registrar testes realizados:
	• Tipo: elétrico, hidráulico ou aerodinâmico
	• Resultado: aprovado ou reprovado
	9. Sair
Encerra o sistema.

Armazenamento de Dados
Os dados são salvos automaticamente em arquivos locais:
	• funcionarios.txt
	• aeronaves.txt

Observações
	• Use códigos únicos para aeronaves
	• Cadastre peças antes de tentar atualizar o status
	• As etapas devem seguir uma ordem

Easter Egg
Existe um pequeno segredo no arquivo funcionarios.txt.
Vale a pena dar uma olhada com atenção.

Dica de uso
Para usar corretamente o sistema:
	1. Cadastre uma aeronave
	2. Adicione peças
	3. Crie etapas
	4. Associe funcionários
	5. Registre testes
Sistema AeroCode

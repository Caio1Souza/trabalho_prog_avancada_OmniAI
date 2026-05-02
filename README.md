Problemas Resolvidos:

No estado inicial, o sistema sofria com:

Acoplamento Forte: A lógica de pagamento estava presa ao Stripe dentro da classe principal.

Rigidez: Adicionar novos modelos (como vídeo) exigia alterar vários pontos do código (if/else infinitos).

Violação de Contratos: Modelos herdavam funções que não suportavam, lançando erros em tempo de execução.

Interfaces "Gordas": Uma única interface obrigava todos os modelos a saberem gerar texto, imagem e áudio.

Aplicando Solid:

1. SRP - Single Responsibility Principle (Responsabilidade Única)
   
Separada a lógica de cobrança da lógica de coordenação da IA.
A classe AssistenteOmniIA não deve saber como cobrar um usuário, apenas que uma cobrança deve ocorrer. Criado a classe PagamentoStripe para cuidar exclusivamente do gateway financeiro.

2. OCP - Open/Closed Principle (Aberto/Fechado)
   
Substituido condicionais (if/else) por um método genérico executarTarefa que aceita um callback (acao).
Por que: Agora o sistema está fechado para modificação e aberto para extensão. Podemos adicionar suporte para geração de Vídeo ou 3D apenas criando novas classes, sem tocar no código central do AssistenteOmniIA.

3. LSP - Liskov Substitution Principle (Substituição de Liskov)
   
Eliminado a herança que forçava modelos de texto a implementarem (e falharem em) métodos de imagem.
Garante que qualquer classe que implemente uma interface (como IGeradorTexto) possa ser usada de forma intercambiável sem quebrar o sistema ou lançar exceções inesperadas.

4 ISP - Interface Segregation Principle (Segregação de Interface)
   
Dividido a interface antiga IModelosIA em interfaces menores: IGeradorTexto e IGeradorImagem.
Evita que classes sejam obrigadas a depender de métodos que não utilizam, mantendo o código mais limpo e os contratos mais coerentes.

5 DIP - Dependency Inversion Principle (Inversão de Dependência)
    
O AssistenteOmniIA agora depende da interface IServicoPagamento e não da classe concreta PagamentoStripe. A dependência é injetada via construtor.
Isso desacopla o sistema. Se a startup decidir mudar para PayPal ou Pix, basta criar uma nova classe que siga a interface, sem alterar a lógica de negócio da IA.

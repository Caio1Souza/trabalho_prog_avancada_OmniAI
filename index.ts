/**
 * PROJETO OMNIAI - REFATORAÇÃO SOLID
 */

// DIP (Dependency Inversion Principle) ---
// Definido uma interface para o pagamento. O sistema agora depende de uma 
// abstração e não de uma classe concreta (Stripe/PayPal).
interface IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void;
}

// SRP (Single Responsibility Principle) ---
// Esta classe tem uma única responsabilidade: realizar a ponte com o gateway Stripe.
class PagamentoStripe implements IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void {
        console.log(`[Pagamento]: Processando R$${valor} via Stripe.`);
    }
}

// ISP (Interface Segregation Principle) ---
// Em vez de uma interface "IModelosIA" com tudo, segregado em contratos menores.
// Assim, um modelo de texto não é obrigado a implementar métodos de imagem.
interface IGeradorTexto {
    gerarTexto(prompt: string): string;
}

interface IGeradorImagem {
    gerarImagem(prompt: string): string;
}

// LSP (Liskov Substitution Principle) ---
// ModeloGPT4 implementa IGeradorTexto. Ele pode substituir qualquer contrato 
// de geração de texto sem lançar exceções inesperadas para o sistema.
class ModeloGPT4 implements IGeradorTexto {
    gerarTexto(prompt: string): string {
        return `[Resposta GPT]: Processando texto para: ${prompt}`;
    }
}

class ModeloDallE implements IGeradorImagem {
    gerarImagem(prompt: string): string {
        return `[Dall-E]: URL da imagem para: ${prompt}`;
    }
}

// OCP (Open/Closed Principle) ---
// A classe AssistenteOmniIA está fechada para modificação (não precisamos mexer nela 
// para adicionar Vídeo, por exemplo) e aberta para extensão via callbacks/generics.
class AssistenteOmniIA {
    private servicoPagamento: IServicoPagamento;

    // Injeção de Dependência (DIP): Recebe a interface no construtor.
    constructor(pagamento: IServicoPagamento) {
        this.servicoPagamento = pagamento;
    }

    /**
     * Método genérico <T> para processar qualquer tipo de IA.
     * o OCP executa qualquer acao passada por parâmetro.
     */
    executarTarefa<T>(usuarioId: string, valor: number, acao: () => T): T | null {
        try {
            console.log(`--- Iniciando Operação para Usuário: ${usuarioId} ---`);
            
            // SRP: A lógica de execução da IA é delegada para o callback 'acao'
            const resultado = acao();
            
            // SRP: A responsabilidade de cobrança é delegada para o serviço injetado
            this.servicoPagamento.cobrar(usuarioId, valor);
            
            console.log("Status: Sucesso.");
            return resultado;
        } catch (error) {
            console.error(`[ERRO OMNIAI]: Falha ao processar: ${error}`);
            return null;
        } finally {
            console.log("--- Fim do Processamento ---\n");
        }
    }
}




const gatewayPagamento = new PagamentoStripe();
const app = new AssistenteOmniIA(gatewayPagamento);

const gpt = new ModeloGPT4();
const dalle = new ModeloDallE();


// Passado apenas a função que o app deve executar (Open/Closed)
app.executarTarefa("user_888", 2.0, () => gpt.gerarTexto("Finalizando projeto SOLID"));
app.executarTarefa("user_999", 5.0, () => dalle.gerarImagem("Um robô escrevendo código limpo"));
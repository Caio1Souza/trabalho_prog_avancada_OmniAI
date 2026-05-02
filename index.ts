// OCP (Open/Closed Principle) ---

interface IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void;
}

class SistemaCobrancaStripe implements IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void {
        console.log(`Cobrando R$${valor} via Stripe do usuário ${usuarioId}`);
    }
}

// Interfaces do ISP e LSP mantidas
interface IGeradorTexto { gerarTexto(prompt: string): string; }
interface IGeradorImagem { gerarImagem(prompt: string): string; }

class ModeloGPT4 implements IGeradorTexto {
    gerarTexto(prompt: string): string { return `[GPT-4]: ${prompt}`; }
}

class ModeloDallE implements IGeradorImagem {
    gerarImagem(prompt: string): string { return `[Dall-E]: Imagem de ${prompt}`; }
}

// OCP: A classe agora é "fechada" para modificação. 
// Se for Vídeo, Áudio ou 3D no futuro, este código não muda.
class AssistenteOmniIA {
    private servicoPagamento: IServicoPagamento;

    constructor(pagamento: IServicoPagamento) {
        this.servicoPagamento = pagamento;
    }

    // Agora recene uma função (callback) que retorna o resultado.
    // Isso permite que qualquer novo tipo de IA seja injetado aqui.
    executarTarefa(usuarioId: string, valor: number, acao: () => string): void {
        console.log("Iniciando processamento OmniAI...");
        
        // Executa a ação independente de qual tipo de IA seja
        const resultado = acao();
        console.log(resultado);

        this.servicoPagamento.cobrar(usuarioId, valor);
        console.log("Tarefa finalizada com sucesso.\n");
    }
}


const pagamento = new SistemaCobrancaStripe();
const omni = new AssistenteOmniIA(pagamento);

const gpt4 = new ModeloGPT4();
const dalle = new ModeloDallE();

// Exemplo de Texto
omni.executarTarefa("user_1", 1.50, () => gpt4.gerarTexto("Como funciona o OCP?"));

// Exemplo de Imagem
omni.executarTarefa("user_2", 5.00, () => dalle.gerarImagem("Um escritório moderno"));


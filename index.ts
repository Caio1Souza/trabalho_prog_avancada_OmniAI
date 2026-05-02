
interface IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void;
}

class SistemaCobrancaStripe implements IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void {
        console.log(`Cobrando R$${valor} via Stripe do usuário ${usuarioId}`);
    }
}

interface IGeradorTexto {
    gerarTexto(prompt: string): string;
}

interface IGeradorImagem {
    gerarImagem(prompt: string): string;
}

// LSP: Em vez de uma classe pai que força comportamentos não suportados,
// cada modelo é uma implementação concreta e segura de sua interface.

class ModeloGPT4 implements IGeradorTexto {
    // Esta classe é uma substituta perfeita para qualquer lugar que peça IGeradorTexto
    gerarTexto(prompt: string): string {
        return `[GPT-4 Texto]: Respondendo ao prompt: ${prompt}`;
    }
}

class ModeloDallE implements IGeradorImagem {
    // Esta classe é uma substituta para qualquer lugar que peça IGeradorImagem
    gerarImagem(prompt: string): string {
        return `[Dall-E Imagem]: URL da imagem baseada em: ${prompt}`;
    }
}

class AssistenteOmniIA {
    public nomeModelo: string;
    private servicoPagamento: IServicoPagamento;

    constructor(nomeModelo: string, pagamento: IServicoPagamento) {
        this.nomeModelo = nomeModelo;
        this.servicoPagamento = pagamento;
    }

    // O método de processamento agora deve ser flexível.
    // Removido a herança problemática de ModeloFocadoEmTexto.
    processar(prompt: string, gerador: IGeradorTexto | IGeradorImagem): void {
        console.log(`Iniciando processamento com ${this.nomeModelo}...`);
        
        let resultado = "";
        
        // Verificação segura de tipo (Type Guards do TS)
        if ("gerarTexto" in gerador) {
            resultado = gerador.gerarTexto(prompt);
        } else if ("gerarImagem" in gerador) {
            resultado = gerador.gerarImagem(prompt);
        }

        console.log(resultado);
        this.servicoPagamento.cobrar("user_999", 1.50);
    }
}

// Testando a substituição segura
const pagamento = new SistemaCobrancaStripe();
const omni = new AssistenteOmniIA("OmniManager", pagamento);

const gpt4 = new ModeloGPT4();
omni.processar("Explique o LSP", gpt4); // Funciona sem erros inesperados
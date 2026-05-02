// --- REFATORAÇÃO: ISP (Interface Segregation Principle) ---

interface IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void;
}

class SistemaCobrancaStripe implements IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void {
        console.log(`Cobrando R$${valor} via Stripe do usuário ${usuarioId}`);
    }
}

// ISP: Em vez de uma interface única, criado interfaces específicas
interface IGeradorTexto {
    gerarTexto(prompt: string): string;
}

interface IGeradorImagem {
    gerarImagem(prompt: string): string;
}

interface IGeradorAudio {
    gerarAudio(prompt: string): string;
}

//  classe principal agora não implementa mais uma interface "faz-tudo"
class AssistenteOmniIA {
    public nomeModelo: string;
    private servicoPagamento: IServicoPagamento;

    constructor(nomeModelo: string, pagamento: IServicoPagamento) {
        this.nomeModelo = nomeModelo;
        this.servicoPagamento = pagamento;
    }

    // Matenddo os métodos aqui por enquanto para não quebrar o processarRequisicaoUsuario

    processarRequisicaoUsuario(prompt: string, tipo: string): void {
        console.log(`Iniciando processamento com ${this.nomeModelo}...`);

        if (tipo === "TEXTO") {
            console.log(this.gerarTexto(prompt));
        } else if (tipo === "IMAGEM") {
            console.log(this.gerarImagem(prompt));
        } else {
            throw new Error("Tipo de IA não suportado.");
        }
        
        this.servicoPagamento.cobrar("user_999", 1.50);
    }

    gerarTexto(prompt: string): string { return `[Texto]: ${prompt}`; }
    gerarImagem(prompt: string): string { return `[Imagem]: URL para ${prompt}`; }
}

// modelo pode ser APENAS de texto
class ModeloApenasTexto implements IGeradorTexto {
    gerarTexto(prompt: string): string {
        return `[Modelo Especialista em Texto]: ${prompt}`;
    }
}
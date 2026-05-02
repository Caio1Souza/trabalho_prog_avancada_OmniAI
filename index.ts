// 

// DIP: Criado uma interface para que o sistema não dependa de uma implementação específica (Stripe)
interface IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void;
}

// SRP: Classe com a única responsabilidade de lidar com o Stripe
class SistemaCobrancaStripe implements IServicoPagamento {
    cobrar(usuarioId: string, valor: number): void {
        console.log(`Cobrando R$${valor} via Stripe do usuário ${usuarioId}`);
    }
}

interface IModelosIA {
    gerarTexto(prompt: string): string;
    gerarImagem(prompt: string): string;
    gerarAudio(prompt: string): string;
}

class AssistenteOmniIA implements IModelosIA {
    public nomeModelo: string;
    private servicoPagamento: IServicoPagamento; // Agora usamos a interface

    // DIP: Recebe o serviço de pagamento pelo construtor (Injeção de Dependência)
    constructor(nomeModelo: string, pagamento: IServicoPagamento) {
        this.nomeModelo = nomeModelo;
        this.servicoPagamento = pagamento;
    }

    processarRequisicaoUsuario(prompt: string, tipo: string): void {
        console.log(`Iniciando processamento com ${this.nomeModelo}...`);

        if (tipo === "TEXTO") {
            console.log(this.gerarTexto(prompt));
        } else if (tipo === "IMAGEM") {
            console.log(this.gerarImagem(prompt));
        } else if (tipo === "AUDIO") {
            console.log(this.gerarAudio(prompt));
        } else {
            throw new Error("Tipo de IA não suportado.");
        }
        
        // SRP: A classe apenas chama o serviço, ela não sabe mais como cobrar
        this.servicoPagamento.cobrar("user_999", 1.50);
    }

    gerarTexto(prompt: string): string { return `[Texto]: ${prompt}`; }
    gerarImagem(prompt: string): string { return `[Imagem]: URL para ${prompt}`; }
    gerarAudio(prompt: string): string { return `[Áudio]: Arquivo para ${prompt}`; }
}

// Para testar:
const pagamento = new SistemaCobrancaStripe();
const omni = new AssistenteOmniIA("ChatGPT-4", pagamento);
omni.processarRequisicaoUsuario("Olá mundo", "TEXTO");
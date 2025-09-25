function MeiosDePagamento(valor, produto) {
    this.valor = valor;
    this.produto = produto;
    this.status = 'Pendente';
    this.dataPagamento = null;

    this.getValor = function () {
        return this.valor;
    }

    this.setValor = function (valor) {
        if (typeof valor === 'number' && valor > 0) {
            this.valor = valor;
        }
    }

    this.getProduto = function () {
        return this.produto;
    }

    this.pagar = function () {
        this.status = 'Pago';
        this.dataPagamento = new Date();
    }

    this.error = function () {
        if (this.status === "Pago") {

        } else {
            this.status = 'Pendente';
            this.dataPagamento = new Date();
        }
    }

    this.getStatus = function () {
        return this.status;
    }

    this.getData = function () {
		return this.dataPagamento.toLocaleString('pt-BR', {
        	timeZone: 'America/Sao_Paulo',
        	day: '2-digit',
        	month: '2-digit',
        	year: 'numeric',
        	hour: '2-digit',
        	minute: '2-digit'
    	});
    }

	this.valorTotal = function () {
		return this.getValor();
	}
}

function CartaoDeCredito(valor, produto, parcelas, bandeira) {
    this.parcelas = parcelas;
    this.bandeira = bandeira;

	this.autorizarCartao = function () {
        if (typeof this.parcelas === 'number' && this.parcelas > 0 && this.parcelas < 13) {
            if(this.parcelas < 2 && this.parcelas > 0) {
                console.log(`Cartão de crédito ${this.bandeira} - Aprovado àvista`)
                this.pagar();
            } else {
                console.log(`Cartão de crédito ${this.bandeira} Aprovado com parcelas de ${this.parcelas}x de R$${this.valorParcelas()}.`);
                this.pagar();
            }
            
        } else {
            console.log('Número de parcelas inválidas!');
        }
        return this.error();
    }

    this.valorParcelas = function () {
        const num = this.getValor() / this.parcelas;
        return Number(num.toFixed(2));
    }

    MeiosDePagamento.call(this, valor, produto);
}

function CartãoDeDébito(valor, produto, bandeira) {
    this.bandeira = bandeira;

    this.autorizarCartao = function() {
        console.log(`Cartão de Débito ${this.bandeira} Aprovado`)
        this.pagar();
    }

    MeiosDePagamento.call(this, valor, produto);
}

function Pix(valor, produto, chavePix) {
    this.chavePix = chavePix;

    this.pagamentoConfirmado = function() {
        this.pagar();
        console.log(`Pagamento confirmado Via Pix - Chave: ${this.chavePix}.`);
    }

    this.sendPix = function() {
        console.log(`Enviando Pix para chave ${this.chavePix} no valor de R$${this.getValor()}...`)
    }

    MeiosDePagamento.call(this, valor, produto);
}

const pagamento1 = new CartaoDeCredito(12000, 'MacBook', 5, 'Mastercard');
pagamento1.autorizarCartao();
console.log('Status:', pagamento1.getStatus());
console.log('Data:', pagamento1.getData());
console.log('Valor total:', 'R$' + pagamento1.valorTotal());

const pagamento2 = new CartãoDeDébito(2000, 'Tablet', 'Visa');
pagamento2.autorizarCartao();
console.log('Status:', pagamento2.getStatus());
console.log('Data:', pagamento2.getData());
console.log('Valor total:', 'R$' + pagamento2.valorTotal());

const pagamento3 = new Pix(2050, 'Monitor', 'test@pix.com');
pagamento3.sendPix();
pagamento3.pagamentoConfirmado();
console.log('Status:', pagamento3.getStatus());
console.log("Data:", pagamento3.getData());
console.log('Valor Total:' + 'R$' + pagamento3.valorTotal()) 
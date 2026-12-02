// Aguarda o carregamento completo do DOM
// Registra um ouvinte de evento para executar o código apenas quando toda a estrutura HTML estiver carregada
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. MENU MOBILE INTERATIVO
       ========================================================== */
    // Seleciona o botão responsável por abrir/fechar o menu em dispositivos móveis pelo seu ID
    const menuToggle = document.getElementById('menu-toggle');
    // Seleciona o elemento de navegação principal (<nav>) pelo seu ID
    const menu = document.getElementById('menu');

    // Adiciona um evento de clique ao botão hambúrguer
    menuToggle.addEventListener('click', () => {
        // Alterna a classe 'ativo' no menu (adiciona se não existir, remove se já existir)
        menu.classList.toggle('ativo');
    // Encerra a função do evento de clique do botão de menu
    });

    // Fecha o menu automaticamente ao clicar em um link (no celular)
    // Seleciona todos os links (<a>) dentro do menu e percorre cada um deles
    document.querySelectorAll('.menu a').forEach(link => {
        // Adiciona um ouvinte de clique para cada link encontrado
        link.addEventListener('click', () => {
            // Remove a classe 'ativo' do menu para escondê-lo após a navegação
            menu.classList.remove('ativo');
        // Encerra o ouvinte de clique do link
        });
    // Encerra o laço forEach dos links do menu
    });


    /* ==========================================================
       2. FILTRO DE CATEGORIAS DA LOJA VIRTUAL
       ========================================================== */
    // Seleciona todos os botões de filtro de categoria pela classe '.btn-filtro'
    const botoesFiltro = document.querySelectorAll('.btn-filtro');
    // Seleciona todos os cartões de produtos e serviços pela classe '.card-produto'
    const cardsProdutos = document.querySelectorAll('.card-produto');

    // Percorre cada botão de filtro para configurar sua interação de clique
    botoesFiltro.forEach(botao => {
        // Adiciona um evento de clique ao botão de filtro atual
        botao.addEventListener('click', () => {
            // Remove a classe 'ativo' de todos os botões e adiciona no clicado
            // Percorre todos os botões de filtro removendo o destaque visual ('ativo')
            botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
            // Adiciona a classe 'ativo' apenas no botão que foi clicado
            botao.classList.add('ativo');

            // Obtém o valor do atributo 'data-categoria' do botão clicado (ex: 'todos', 'servicos', 'produtos')
            const categoriaSelecionada = botao.getAttribute('data-categoria');

            // Mostra ou esconde os cards conforme a categoria
            // Percorre todos os cartões da vitrine para verificar se devem ser exibidos
            cardsProdutos.forEach(card => {
                // Obtém a categoria associada ao cartão atual através do atributo 'data-categoria'
                const categoriaCard = card.getAttribute('data-categoria');
                // Verifica se o filtro escolhido é 'todos' ou se corresponde à categoria do cartão
                if (categoriaSelecionada === 'todos' || categoriaSelecionada === categoriaCard) {
                    // Exibe o cartão definindo seu estilo display como 'flex'
                    card.style.display = 'flex';
                // Caso o cartão não pertença à categoria filtrada
                } else {
                    // Oculta o cartão definindo seu estilo display como 'none'
                    card.style.display = 'none';
                // Encerra a estrutura condicional if/else
                }
            // Encerra o laço forEach dos cartões de produtos
            });
        // Encerra o ouvinte de clique do botão de filtro
        });
    // Encerra o laço forEach dos botões de filtro
    });


    /* ==========================================================
       3. CARRINHO DE COMPRAS FUNCIONAL
       ========================================================== */
    // Inicializa um array vazio para armazenar os objetos (nome e preço) adicionados ao carrinho
    let carrinho = [];

    // Seleciona o painel lateral (modal) do carrinho pelo seu ID
    const modalCarrinho = document.getElementById('modal-carrinho');
    // Seleciona o botão do cabeçalho que abre o carrinho
    const btnAbrirCarrinho = document.getElementById('abrir-carrinho');
    // Seleciona o botão '×' dentro do modal que fecha o carrinho
    const btnFecharCarrinho = document.getElementById('fechar-carrinho');
    // Seleciona a lista (<ul>) onde os itens do carrinho serão inseridos dinamicamente
    const listaItensCarrinho = document.getElementById('itens-carrinho');
    // Seleciona o elemento <span> que exibe o contador numérico de itens no botão do carrinho
    const contadorCarrinho = document.getElementById('contador-carrinho');
    // Seleciona o elemento que exibe o valor monetário total do carrinho
    const valorTotalElemento = document.getElementById('valor-total');
    // Seleciona o botão de finalizar pedido dentro do carrinho
    const btnFinalizar = document.getElementById('btn-finalizar');

    // Abrir e fechar janela lateral do carrinho
    // Ao clicar no botão do carrinho, adiciona a classe 'aberto' para exibir o painel lateral
    btnAbrirCarrinho.addEventListener('click', () => modalCarrinho.classList.add('aberto'));
    // Ao clicar no botão fechar, remove a classe 'aberto' para ocultar o painel lateral
    btnFecharCarrinho.addEventListener('click', () => modalCarrinho.classList.remove('aberto'));

    // Adicionar produtos/serviços ao carrinho
    // Seleciona todos os botões de compra ('.btn-adicionar') e percorre cada um
    document.querySelectorAll('.btn-adicionar').forEach(botao => {
        // Adiciona um evento de clique a cada botão 'Adicionar ao Carrinho'
        botao.addEventListener('click', () => {
            // Lê o nome do produto/serviço armazenado no atributo 'data-nome' do botão
            const nome = botao.getAttribute('data-nome');
            // Lê o preço no atributo 'data-preco' e converte de texto para número decimal (float)
            const preco = parseFloat(botao.getAttribute('data-preco'));

            // Adiciona um novo objeto com nome e preço ao array 'carrinho'
            carrinho.push({ nome, preco });
            // Chama a função que atualiza a interface visual e os cálculos do carrinho
            atualizarCarrinho();
            // Abre automaticamente o painel lateral do carrinho para feedback visual ao usuário
            modalCarrinho.classList.add('aberto'); // Abre o carrinho para mostrar o item
        // Encerra o evento de clique do botão adicionar
        });
    // Encerra o laço forEach dos botões adicionar
    });

    // Atualiza a exibição visual e a soma dos valores
    // Declara a função responsável por renderizar os itens e recalcular o total do carrinho
    function atualizarCarrinho() {
        // Limpa todo o conteúdo HTML atual da lista de itens do carrinho
        listaItensCarrinho.innerHTML = '';
        // Inicializa a variável acumuladora do valor total em zero
        let total = 0;

        // Verifica se o array do carrinho está vazio
        if (carrinho.length === 0) {
            // Exibe a mensagem padrão informando que o carrinho está vazio
            listaItensCarrinho.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';
        // Caso existam itens no carrinho
        } else {
            // Percorre cada item do array 'carrinho' juntamente com seu índice (posição)
            carrinho.forEach((item, index) => {
                // Soma o preço do item atual ao valor total acumulado
                total += item.preco;

                // Cria dinamicamente um novo elemento de lista (<li>) na memória
                const li = document.createElement('li');
                // Adiciona a classe CSS 'item-carrinho' ao elemento <li> criado
                li.classList.add('item-carrinho');
                // Define o conteúdo HTML interno do <li> com nome, preço formatado e botão remover
                li.innerHTML = `
                    <div>
                        <strong>${item.nome}</strong><br>
                        <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <button class="btn-remover" data-index="${index}">Remover</button>
                `;
                // Insere o elemento <li> montado dentro da lista <ul> do carrinho no DOM
                listaItensCarrinho.appendChild(li);
            // Encerra o laço forEach que monta os itens
            });

            // Adiciona evento para remover cada item
            // Seleciona todos os botões 'Remover' recém-criados dentro do carrinho
            document.querySelectorAll('.btn-remover').forEach(btn => {
                // Adiciona um ouvinte de clique para cada botão de remoção
                btn.addEventListener('click', (e) => {
                    // Obtém o índice do item a ser removido a partir do atributo 'data-index'
                    const idx = e.target.getAttribute('data-index');
                    // Remove 1 elemento do array 'carrinho' na posição 'idx'
                    carrinho.splice(idx, 1);
                    // Chama novamente atualizarCarrinho() para re-renderizar a lista e recalcular o total
                    atualizarCarrinho();
                // Encerra o ouvinte de clique do botão remover
                });
            // Encerra o laço forEach dos botões remover
            });
        // Encerra o bloco condicional if/else
        }

        // Atualiza o número exibido no contador do carrinho com a quantidade total de itens
        contadorCarrinho.textContent = carrinho.length;
        // Atualiza o texto do valor total formatando com duas casas decimais e vírgula
        valorTotalElemento.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    // Encerra a função atualizarCarrinho
    }

    // Simulação de checkout
    // Adiciona um evento de clique ao botão 'Finalizar Pedido'
    btnFinalizar.addEventListener('click', () => {
        // Verifica se o usuário está tentando finalizar com o carrinho vazio
        if (carrinho.length === 0) {
            // Exibe um alerta solicitando a inclusão de pelo menos um item
            alert('Adicione pelo menos um produto ou serviço antes de finalizar.');
            // Interrompe a execução da função neste ponto
            return;
        // Encerra a verificação de carrinho vazio
        }
        // Exibe mensagem de confirmação do pedido ao usuário
        alert('Pedido recebido com sucesso! Nossa equipe da TKL Serviços entrará em contato para confirmar o agendamento/entrega.');
        // Esvazia o array do carrinho após a conclusão do pedido
        carrinho = [];
        // Atualiza a interface do carrinho para refletir que ele voltou a ficar vazio
        atualizarCarrinho();
        // Fecha o painel lateral do carrinho
        modalCarrinho.classList.remove('aberto');
    // Encerra o evento de clique do botão finalizar
    });


    /* ==========================================================
       4. SIMULADOR DE ORÇAMENTO RÁPIDO
       ========================================================== */
    // Seleciona o botão 'Calcular Estimativa' do simulador pelo seu ID
    const btnCalcular = document.getElementById('btn-calcular');
    // Seleciona a caixa onde o resultado do orçamento será exibido
    const resultadoSimulacao = document.getElementById('resultado-simulacao');

    // Adiciona um ouvinte de clique ao botão de cálculo do simulador
    btnCalcular.addEventListener('click', () => {
        // Obtém o valor/hora da especialidade selecionada e converte para número decimal
        const valorHora = parseFloat(document.getElementById('tipo-servico').value);
        // Obtém a quantidade de horas digitada e converte para número inteiro
        const horas = parseInt(document.getElementById('horas-estimadas').value);
        // Obtém o fator multiplicador de urgência (1 ou 1.3) e converte para decimal
        const multiplicadorUrgencia = parseFloat(document.getElementById('urgencia').value);

        // Valida se o valor de horas não é um número válido ou se é menor que 1
        if (isNaN(horas) || horas < 1) {
            // Exibe um alerta pedindo uma quantidade válida de horas
            alert('Por favor, informe uma quantidade válida de horas (mínimo 1 hora).');
            // Interrompe o cálculo caso a validação falhe
            return;
        // Encerra a validação do campo de horas
        }

        // Calcula o valor total multiplicando o valor/hora pelas horas e pelo fator de urgência
        const totalEstimado = valorHora * horas * multiplicadorUrgencia;

        // Remove a classe 'oculto' para tornar visível a caixa de resultado da simulação
        resultadoSimulacao.classList.remove('oculto');
        // Insere o HTML com o valor estimado formatado em reais e uma observação sobre materiais
        resultadoSimulacao.innerHTML = `
            <strong>Estimativa de Investimento:</strong> R$ ${totalEstimado.toFixed(2).replace('.', ',')}<br>
            <small>*Valor aproximado para ${horas}h de serviço técnico. Materiais não inclusos.</small>
        `;
    // Encerra o evento de clique do botão calcular
    });


    /* ==========================================================
       5. FORMULÁRIO DE CONTATO COM VALIDAÇÃO
       ========================================================== */
    // Seleciona o elemento de formulário de contato pelo seu ID
    const formContato = document.getElementById('form-contato');
    // Seleciona o parágrafo onde as mensagens de validação/sucesso serão exibidas
    const feedbackForm = document.getElementById('feedback-form');

    // Adiciona um ouvinte para o evento de envio (submit) do formulário
    formContato.addEventListener('submit', (evento) => {
        // Previne o comportamento padrão do navegador de recarregar a página ao enviar o formulário
        evento.preventDefault(); // Impede o recarregamento da página

        // Captura o valor do campo nome removendo espaços em branco extras nas extremidades
        const nome = document.getElementById('nome').value.trim();
        // Captura o valor do campo e-mail removendo espaços extras
        const email = document.getElementById('email').value.trim();
        // Captura o valor do campo telefone removendo espaços extras
        const telefone = document.getElementById('telefone').value.trim();
        // Captura o valor do campo mensagem removendo espaços extras
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação simples
        // Verifica se o nome digitado possui menos de 3 caracteres
        if (nome.length < 3) {
            // Exibe mensagem de erro em vermelho solicitando o nome completo
            exibirMensagem('Por favor, digite seu nome completo.', 'red');
            // Interrompe o envio do formulário
            return;
        // Encerra a validação do campo nome
        }

        // Verifica se o e-mail contém os caracteres '@' e '.'
        if (!email.includes('@') || !email.includes('.')) {
            // Exibe mensagem de erro em vermelho solicitando um e-mail válido
            exibirMensagem('Por favor, insira um e-mail válido.', 'red');
            // Interrompe o envio do formulário
            return;
        // Encerra a validação do campo e-mail
        }

        // Verifica se o telefone informado tem menos de 8 caracteres
        if (telefone.length < 8) {
            // Exibe mensagem de erro em vermelho solicitando um telefone válido
            exibirMensagem('Por favor, informe um telefone válido com DDD.', 'red');
            // Interrompe o envio do formulário
            return;
        // Encerra a validação do campo telefone
        }

        // Verifica se a descrição do problema possui menos de 10 caracteres
        if (mensagem.length < 10) {
            // Exibe mensagem de erro em vermelho pedindo mais detalhes
            exibirMensagem('Descreva com mais detalhes o reparo necessário.', 'red');
            // Interrompe o envio do formulário
            return;
        // Encerra a validação do campo mensagem
        }

        // Sucesso
        // Se todas as validações passarem, exibe a mensagem de confirmação em verde
        exibirMensagem(`Obrigado, ${nome}! Sua solicitação foi enviada. Responderemos em breve.`, 'green');
        // Limpa todos os campos do formulário após o envio bem-sucedido
        formContato.reset();
    // Encerra o evento de submit do formulário
    });

    // Função auxiliar para exibir mensagens de feedback e definir sua cor no formulário
    function exibirMensagem(texto, cor) {
        // Define o texto da mensagem no elemento de feedback
        feedbackForm.textContent = texto;
        // Aplica a cor recebida ('red' para erro ou 'green' para sucesso) ao texto
        feedbackForm.style.color = cor;
    // Encerra a função exibirMensagem
    }
// Encerra o ouvinte principal DOMContentLoaded
});
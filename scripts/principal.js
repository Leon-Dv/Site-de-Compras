let carrinho = [];

//Salvando o carrinho no localStorage
function salvarCarrinho(){
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

//Carregando o carrinho do localStorage
function carregarCarrinho(){
    let salvo = localStorage.getItem("carrinho");

    if(salvo){
        carrinho = JSON.parse(salvo);

    } else {
        carrinho = []
    }

    // Atualiza o número visualmente assim que carregar a página
    document.getElementById("contagem-carrinho").textContent = carrinho.length;
}


// Esta função monta uma lista de cards na tela da página para cada produto
// informado em "listaProdutos"
function mostraProdutos(listaProdutos) {
    // Pega o objeto DOM do elemento "main" que conterá a lista de cards.
    let conteudo = document.getElementById("lista-roupas");

    // Limpa a lista de cards na página.
    conteudo.innerHTML = "";

    // Para cada produto na lista de produtos informada...
    for(let i = 0; i < listaProdutos.length; i++) {
        // Cria o card vazio.
        let div = document.createElement("div");
        div.className = "card";

        // Cria a imagem com a foto e adiciona ao card.
        let img = document.createElement("img");
        img.className = "foto-roupa";
        img.setAttribute("src", `img/${listaProdutos[i].codigo}.jpg`);
        div.appendChild(img);

        // Cria um parágrafo com o nome da roupa e adiciona ao card.
        let pNome = document.createElement("p");
        pNome.className = "nome-roupa";
        pNome.textContent = listaProdutos[i].nome;
        div.appendChild(pNome);

        // Cria um parágrafo com o preço da roupa e adiciona ao card.
        let pPreco = document.createElement("p");
        pPreco.className = "preco-roupa";
        pPreco.textContent = listaProdutos[i].preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        div.appendChild(pPreco);

        // Cria o botão para "Adicionar ao Carrinho" e adiciona ao card.
        let btn = document.createElement("button");
        btn.className = "btn-comprar";
        btn.textContent = "Adicionar ao Carrinho";
        btn.addEventListener("click", function() {
            adicionaAoCarrinho(listaProdutos[i]);
        });
        div.appendChild(btn);

        // Se o produto está em oferta, adiciona a marca de oferta.
        if(listaProdutos[i].oferta) {
            let oferta = document.createElement("div");
            oferta.className = "marca-oferta";
            oferta.textContent = "Oferta";
            div.appendChild(oferta);
        }

        // Adiciona o card ao contéudo da página.
        conteudo.appendChild(div);
    }
}

// Esta função filtra os produtos por nome, a partir do que foi informado
// no input de pesquisa.
function pesquisarProdutos(listaProdutos) {
    // Pega o texto digitado no campo de pesquisa (toUpperCase passa para maiúsculo).
    let textoPesquisa = document.getElementById("input-pesquisa").value.toUpperCase();
    
    let filtrados = [];
    for(let i = 0; i < listaProdutos.length; i++) {
        // O método "includes" verifica se o texto passado está dentro
        // do nome.
        if(listaProdutos[i].nome.toUpperCase().includes(textoPesquisa)) {
            filtrados.push(listaProdutos[i]);
        }
    }

    mostraProdutos(filtrados);
}

// Adiciona o produto passado como parâmetro ao carrinho de compras.
function adicionaAoCarrinho(produto) {
    // Verifica se o produto existe no carrinho. Se já tiver sido adicionado, 
    // soma mais um na quantidade do produto.
    let achou = false;
    for(let j = 0; j < carrinho.length; j++) {
        if(carrinho[j].produto.codigo === produto) {
            carrinho[j].quantidade++;
            achou = true;
           
        }
    }

    // Se o produto ainda não foi adicionado ao carrinho, inclui no carrinho com
    // quantidade 1.
    if(!achou) {
        carrinho.push({
            produto: produto,
            quantidade: 1
        });
        document.getElementById("contagem-carrinho").textContent = carrinho.length;

        salvarCarrinho();
    }
     salvarCarrinho();
}

// Calcula o total do carrinho
function calculaTotalCarrinho() {
    let total = 0;
    for(let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].produto.preco * carrinho[i].quantidade;
    }
    return total;
}

// Preenche a tabela com os itens do carrinho e mostra o total.
function preencheTabelaCarrinho() {
    // Pega e limpa o conteúdo da tabela com os dados do carrinho
    let conteudoCarrinho = document.getElementById("conteudo-carrinho");
    conteudoCarrinho.innerHTML = "";

    // Mostra cada item do carrinho como uma linha na tabela.
    for(let i = 0; i < carrinho.length; i++) {
        let tr = document.createElement("tr");
        conteudoCarrinho.appendChild(tr);

        // Cria célula para o número do item
        let td = document.createElement("td");
        td.textContent = i + 1;
        tr.appendChild(td);

        // Cria e preenche célula com o nome do produto. 
        td = document.createElement("td");
        td.textContent = carrinho[i].produto.nome;
        tr.appendChild(td);

        // Cria e preenche célula com o preço do produto.
        td = document.createElement("td");
        td.textContent = carrinho[i].produto.preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        tr.appendChild(td);

        // Cria e preenche célula com a quantidade.
        td = document.createElement("td");
        
        // Coloca um input para permitir que o usuário altere a quantidade
        let input = document.createElement("input");
        input.type = "number";
        input.min = 1;
        input.step = 1;
        input.value = carrinho[i].quantidade;
        td.appendChild(input);

        tr.appendChild(td);

        // Calcula o subtotal do item
        let subtotal = carrinho[i].produto.preco * carrinho[i].quantidade;
        
        // Inclui uma célula para mostrar o subtotal na tabela  
        td = document.createElement("td");
        td.id = `subtotal${i+1}`;
        td.textContent = subtotal.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        tr.appendChild(td);

        input.addEventListener("change", function() {
        // Se valor menor que 1, volta para 1
        if(input.value < 1) input.value = 1;

        // Atualiza a quantidade no array em memória
        carrinho[i].quantidade = Number(input.value);

            salvarCarrinho();

        // Recalcula o subtotal
        let novoSubtotal = carrinho[i].quantidade * carrinho[i].produto.preco;
        let tdSubtotal = document.getElementById(`subtotal${i+1}`);
        tdSubtotal.textContent = novoSubtotal.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});

        // Recalcula o total
        let totalCarrinho = document.getElementById("total-compra");
        totalCarrinho.textContent = calculaTotalCarrinho().toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        });

        
    // Botão remover
        td = document.createElement("td");
        let btnRemover = document.createElement("button");
        btnRemover.textContent = "X";
        btnRemover.className = "btn-remover";

        btnRemover.addEventListener("click", function() {
            // Remove o item do array
            carrinho.splice(i, 1);

            // Atualiza o número mostrado no ícone do carrinho
            document.getElementById("contagem-carrinho").textContent = carrinho.length;

            salvarCarrinho();

            // Reconstrói a tabela inteira
            preencheTabelaCarrinho();
        });

        td.appendChild(btnRemover);
        tr.appendChild(td);

    }

    // Atualiza o total do carrinho
    let totalCarrinho = document.getElementById("total-compra");
    totalCarrinho.textContent = calculaTotalCarrinho().toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});


}

// Ao carregar a página, mostra todos os produtos e inclui o evento 
// de "input" do campo de pesquisa.
document.addEventListener("DOMContentLoaded", function() {
    carregarCarrinho();
    mostraProdutos(produtos);

    let campoPesquisa = document.getElementById("input-pesquisa");
    campoPesquisa.addEventListener("input", function() {
        pesquisarProdutos(produtos);
    });

    let btnCarrinho = document.getElementById("icone-carrinho");
    btnCarrinho.addEventListener("click", function() {
        let painelCarrinho = document.getElementById("painel-carrinho");
        painelCarrinho.style.display = "block";

        preencheTabelaCarrinho();
    });

    let btnFechar = document.getElementById("btn-fechar");
    btnFechar.addEventListener("click", function() {
        let painelCarrinho = document.getElementById("painel-carrinho");
        painelCarrinho.style.display = "none";
    });
});





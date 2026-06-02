let totalPedidos = 0;
let faturamento = 0;

function addCarrinho(produto, preco) {
    totalPedidos+= 1;
    faturamento += preco;

    const contadorElement = document.getElementById("contador");
    const faturamentoElement = document.getElementById("faturamento");

    faturamentoElement.innerText = `Total do pedido: R$ ${faturamento}`;
    contadorElement.innerHTML = `Total de produtos: ${totalPedidos}`;

    console.log(`Pedido realizado: ${produto} - Preço R$ ${preco}`);
}
    //Abrir uma função chamada FazerPedido
    //A função deve receber os parametros produto e preco

    //Somar 1 ao total de pedidos realizados 

    //Adicionar o preço do produto ao faturamento total

    //Procurar o elemento com id "contador"

    //  Atualizar o texto desse elemento usando a variavel totalPedidos

    //Procurar o elemento com id "faturamento"

    //Atualizar o texto desse elemento com id "faturamento"

    //Registrar uma mensagem no console informado
    // qual produto foi pedido e qual era o seu preço  
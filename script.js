// 1. Função para rolagem suave ao clicar nos links do menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
            });
           });
           });

           // 2. Simulação de "Adicionar ao Carrinho" com alerta personalizado
           const cards = document.querySelectorAll('.card');

           cards.forEach(card => {
            card.addEventListener('click', () => {
                const nomeProduto = card.querySelector('h3').innerText;
                alert(`Ótima escolha! O item "${nomeProduto}" foi selecionado para o seu pedido.`);
            });
           });

           // 3. Efeito de mudar a cor do cabeçalho ao rolar a página
           window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrolly > 50) {
                header.style.backgroundColor = '#fce4ec'; // Fica levemente rosa ao rolar
                } else {
                    header.style.backgroundColor = '#fff';
                    }
                    });

                    document.getElementById('form-pedido').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o site de recarregar

    const nome = document.getElementById('nome').value;
    const produto = document.getElementById('produto').value;
    const msg = document.getElementById('mensagem').value;

    // Substitua pelo seu número de telefone (com DDD)
    const telefone = "5511999999999"; 

    const texto = `Olá! Meu nome é ${nome}. Gostaria de encomendar: ${produto}. Observações: ${msg}`;
    const msgFormatada = encodeURIComponent(texto);

    // Código para salvar no Banco de Dados Java
    fetch("http://localhost:8080/pedidos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nomeItem: produto, // Pega o nome do produto do formulário
            preco: 0.0         // Como o formulário não tem preço fixo, salvamos como 0 ou você pode definir
        })
    })
    .then(res => console.log("Salvo no banco com sucesso!"))
    .catch(err => console.error("Erro ao salvar no banco", err));
    window.open(`https://wa.me/${telefone}?text=${msgFormatada}`, '_blank');
});
    
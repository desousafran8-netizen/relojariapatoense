// Função para abrir os menus
function abrirMenu(numero) {
  // Esconde todos os menus
  document.querySelectorAll(".conteudo").forEach(div => {
    div.style.display = "none";
  });

  // Mostra o menu selecionado
  document.getElementById("menu" + numero).style.display = "block";
}

// Função para salvar e imprimir o cadastro do cliente (Menu 1)
function salvarCliente() {
  const nome = document.getElementById("nomeCliente").value;
  const endereco = document.getElementById("enderecoCliente").value;
  const contato = document.getElementById("contatoCliente").value;
  const produto = document.getElementById("produtoCliente").value;
  const descricao = document.getElementById("descricaoCliente").value;

  if (nome.trim() === "" || produto.trim() === "") {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  const conteudo = `
    <div style="text-align:center;">
      <img src="relojariafoto.png" alt="Logo Relojoaria Patoense" width="120">
      <h2>Relojoaria Patoense</h2>
      <p><strong>Telefone:</strong> (99) 98120-2820</p>
      <p><strong>Endereço:</strong> Rua 7 de Setembro, 72, Centro</p>
      <p><strong>Cidade/UF:</strong> São João dos Patos - MA</p>
      <hr color="black" size="3">
      <h3><b>DADOS DO CLIENTE</b></h3>
      <hr color="black" size="3">
    </div>

    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Endereço:</strong> ${endereco}</p>
    <p><strong>Contato:</strong> ${contato}</p>
    <p><strong>Produto:</strong> ${produto}</p>
    <p><strong>Descrição:</strong> ${descricao}</p>
    <p><strong>Observação:</strong> <b>Ao retornar, volte com esta nota.</b></p>
  `;

  const janela = window.open("", "_blank");
  janela.document.write("<html><head><title>Nota do Cliente</title></head><body>");
  janela.document.write(conteudo);
  janela.document.write("</body></html>");
  janela.document.close();
  janela.print();
}

// Função para imprimir nota fiscal da venda (Menu 2)
function imprimirNota() {
  const nome = document.getElementById("nomeNota").value.trim();
  const cpf = document.getElementById("cpfNota").value.trim();
  const endereco = document.getElementById("enderecoNota").value.trim();
  const cidade = document.getElementById("cidadeNota").value.trim();
  const qtd = document.getElementById("qtdNota").value.trim();
  const desc = document.getElementById("descNota").value.trim();
  const valor = document.getElementById("valorNota").value.trim();
  const total = document.getElementById("totalNota").value.trim();
  const pagamento = document.getElementById("pagamentoNota").value.trim();
  const data = document.getElementById("dataNota").value.trim();
  const hora = document.getElementById("horaNota").value.trim();
  const obs = document.getElementById("obsNota").value.trim();

  // Verifica campos obrigatórios
  if (!nome || !desc || !total) {
    alert("Preencha os campos obrigatórios antes de imprimir!");
    return;
  }

  // Cria o conteúdo HTML da nota
  const notaHTML = `
    <div style="text-align:center; font-family: Arial, sans-serif;">
      <img src="relojariafoto.png" alt="Logo Relojoaria Patoense" width="120" style="margin-bottom:10px;">
      <hr color="black" size="3">
      <h2 style="margin:0;"><b>Relojoaria Patoense</b></h2>
      <hr color="black" size="3">
      <p style="margin:2px 0;"><strong>Telefone:</strong> (99) 98120-2820</p>
      <p style="margin:2px 0;"><strong>Endereço:</strong> Rua 7 de Setembro, 72, Centro</p>
      <p style="margin:2px 0;"><strong>Cidade/UF:</strong> São João dos Patos - MA</p>
      <hr style="margin:10px 0;">
      <h3 style="margin:0;"> <b>NOTA FISCAL DE VENDA</b></h3>
    </div>

    <div style="font-family: Arial, sans-serif; font-size:14px; margin-top:10px;">
      <p><strong>Nome do Cliente:</strong> ${nome}</p>
      <p><strong>CPF/CNPJ:</strong> ${cpf || "Não informado"}</p>
      <p><strong>Endereço:</strong> ${endereco || "Não informado"}</p>
      <p><strong>Cidade/UF:</strong> ${cidade || "Não informado"}</p>
      <p><strong>Produto:</strong> ${desc}</p>
      <p><strong>Quantidade:</strong> ${qtd || "1"}</p>
      <p><strong>Valor Unitário:</strong> R$ ${valor || "0,00"}</p>
      <p><strong>Total:</strong> <b>R$ ${total}</b></p>
      <p><strong>Forma de Pagamento:</strong> ${pagamento || "Não informado"}</p>
      <p><strong>Data:</strong> ${data || new Date().toLocaleDateString()}</p>
      <p><strong>Hora:</strong> ${hora || new Date().toLocaleTimeString()}</p>
      <p><strong>Observações:</strong> ${obs || "Sem observações."}</p>
      <hr>
      <p style="text-align:center; margin-top:20px;"><b>Obrigado pela preferência, Volte Sempre!</b></p>
    </div>
  `;

  // Abre nova janela para imprimir
  const janela = window.open("", "_blank");
  janela.document.write(`
    <html>
      <head>
        <title>Nota Fiscal - Relojoaria Patoense</title>
        <style>
          @media print {
            body {
              margin: 10px;
              font-family: Arial, sans-serif;
            }
            img {
              display: block;
              margin: 0 auto;
            }
          }
        </style>
      </head>
      <body>${notaHTML}</body>
    </html>
  `);
  janela.document.close();

  // Aguarda carregar a imagem antes de imprimir
  janela.onload = () => janela.print();
}

{
  const janela = window.open("", "_blank");
  janela.document.write("<html><head><title>Nota Fiscal</title></head><body>");
  janela.document.write(notaHTML);
  janela.document.write("</body></html>");
  janela.document.close();
  janela.print();
}

// Função para enviar os dados para o WhatsApp
function salvarNoWhatsApp() {
  let mensagem = "";

  // Verifica se está no menu 1
  if (document.getElementById("menu1").style.display === "block") {
    const nome = document.getElementById("nomeCliente").value;
    const produto = document.getElementById("produtoCliente").value;
    const descricao = document.getElementById("descricaoCliente").value;

    mensagem = `📋 *Cadastro de Cliente*\n\n👤 Nome: ${nome}\n🛠 Produto: ${produto}\n📝 Descrição: ${descricao}`;
  }

  // Verifica se está no menu 2
  else if (document.getElementById("menu2").style.display === "block") {
    const nome = document.getElementById("nomeNota").value;
    const desc = document.getElementById("descNota").value;
    const total = document.getElementById("totalNota").value;

    mensagem = `🧾 *Nota Fiscal da Venda*\n\n👤 Cliente: ${nome}\n🛍 Produto: ${desc}\n💰 Total: R$ ${total}`;
  }

  if (mensagem === "") {
    alert("Nenhum dado para enviar.");
    return;
  }

  // Número da loja
  const numeroLoja = "559981202820";
  const url = `https://wa.me/${numeroLoja}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");
}

// Esconde todos os menus ao carregar a página
window.onload = function () {
  document.querySelectorAll(".conteudo").forEach(div => {
    div.style.display = "none";
  });
};

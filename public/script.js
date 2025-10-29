const mensagem = document.getElementById('mensagem');
const botao = document.getElementById('botao');

let etapa = 1;

botao.addEventListener('click', () => {
  if (etapa === 1) {
    // Primeiro clique → redireciona para o Instagram
    window.open('https://www.instagram.com/p/DQVVr6XkeWwBDAcGZeklwRki6SnL8liS1cYG440/?img_index=1', '_blank');

    // Atualiza mensagem e botão
    mensagem.textContent = 'Antes de ler essa mensagem, bote essa música';
    mensagem.textContent = 'nada demais, só para te lembrar de que você é bonita ao som dessa bela música de fundo'
    botao.textContent = 'Ver no YouTube ▶';
    etapa = 2;
  } else if (etapa === 2) {
    // Segundo clique → vai para o YouTube
    window.open('https://youtube.com/clip/Ugkxl_VahT_bTj3eVruwWcVcK8QN5hHSSnWU?si=WLpEEp4dJOIj0ED3', '_blank');

    // Troca a mensagem final
    mensagem.textContent = 'Mesmo que não tenha curtido, devo ter tirado uma boa risada kakakakak';
    botao.style.display = 'none';
  }
});
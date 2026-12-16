const dialog = document.getElementById('video-dialog');
const player = document.getElementById('eduardo-video');
const title = document.getElementById('video-dialog-title');
const context = document.getElementById('video-context');
const clips = {
  instagram: {
    src: '/assets/eduardo-instagram.mp4',
    poster: '/assets/eduardo-instagram.webp',
    title: 'Seu Instagram ajuda a conquistar clientes?',
    context: 'Um perfil bonito precisa mostrar o que você faz e como entrar em contato.'
  },
  whatsapp: {
    src: '/assets/eduardo-whatsapp.mp4',
    poster: '/assets/eduardo-whatsapp.webp',
    title: 'Seu WhatsApp responde ou vende?',
    context: 'Atendimento claro, perguntas certas e um processo organizado ajudam a conversa a avançar.'
  }
};
function chooseClip(key, play = false) {
  const clip = clips[key];
  if (!clip) return;
  player.pause();
  player.src = clip.src;
  player.poster = clip.poster;
  title.textContent = clip.title;
  context.textContent = clip.context;
  document.querySelectorAll('[data-video-choice]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.videoChoice === key));
  });
  if (play) player.play().catch(() => {});
}
function closeVideo() {
  player.pause();
  player.removeAttribute('src');
  player.load();
  dialog.close();
}
document.querySelectorAll('[data-open-video]').forEach(button => {
  button.addEventListener('click', () => {
    chooseClip(button.dataset.openVideo);
    dialog.showModal();
    player.play().catch(() => {});
  });
});
document.querySelectorAll('[data-video-choice]').forEach(button => {
  button.addEventListener('click', () => chooseClip(button.dataset.videoChoice, true));
});
document.querySelectorAll('[data-close-video]').forEach(button => {
  button.addEventListener('click', closeVideo);
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeVideo();
});
dialog.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
});

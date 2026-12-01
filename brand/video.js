const player = document.querySelector('[data-demo-player]');
if (player) {
  const video = player.querySelector('video');
  const cover = player.querySelector('button');

  function showControls() {
    cover.hidden = true;
    video.controls = true;
  }

  video.addEventListener('error', showControls);
  video.addEventListener('play', showControls);
  cover.addEventListener('click', () => {
    showControls();
    video.focus();
    video.play().catch(showControls);
  });

  if (video.canPlayType('video/mp4') && !video.error) {
    video.controls = false;
    cover.hidden = false;
  }
}

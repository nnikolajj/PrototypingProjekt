<script>
  import Hls from 'hls.js';

  let { src } = $props();
  /** @type {HTMLVideoElement} */
  let video;

  $effect(() => {
    if (!src) return;
    const proxied = `/api/hls?u=${encodeURIComponent(src)}`;
    /** @type {Hls | undefined} */
    let hls;
    if (Hls.isSupported()) {
      const player = new Hls();
      hls = player;
      player.on(Hls.Events.MANIFEST_PARSED, () => {
        player.currentLevel = player.levels.length - 1;
      });
      player.loadSource(proxied);
      player.attachMedia(video);
    } else {
      video.src = proxied;
    }
    return () => hls?.destroy();
  });
</script>

<video bind:this={video} controls style="width:100%"></video>
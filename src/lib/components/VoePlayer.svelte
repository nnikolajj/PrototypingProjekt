<script>
  import Hls from 'hls.js';

  let { src } = $props();
  let video;

  $effect(() => {
    if (!src) return;
    const proxied = `/api/hls?u=${encodeURIComponent(src)}`;
    let hls;
    if (Hls.isSupported()) {
      hls = new Hls();
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        hls.currentLevel = hls.levels.length - 1;
      });
      hls.loadSource(proxied);
      hls.attachMedia(video);
    } else {
      video.src = proxied;
    }
    return () => hls?.destroy();
  });
</script>

<video bind:this={video} controls style="width:100%"></video>
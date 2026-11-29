<script>
  import Hls from 'hls.js';

  let { src } = $props();
  let video;

$effect(() => {
  console.log('src:', src);            // ist die URL überhaupt angekommen?
  if (!src) return;
  let hls;
  if (Hls.isSupported()) {
    hls = new Hls();
    hls.on(Hls.Events.ERROR, (_, d) =>
      console.error('HLS:', d.type, d.details, d.response?.code, d.url));
    hls.on(Hls.Events.MANIFEST_PARSED, (_, d) =>
      console.log('Qualitäten:', d.levels.map((l) => `${l.width}x${l.height}`)));
    hls.loadSource(src);
    hls.attachMedia(video);
  } else {
    video.src = src;
  }
  return () => hls?.destroy();
});
</script>

<video bind:this={video} controls style="width:100%"></video>
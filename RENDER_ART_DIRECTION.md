# Cinematic Anime Scene — Render & Art Direction

This project keeps the original Code Frames procedural anime artwork. The primary reference-matched shot is
`Hillside-move` from `engine/anime/hillside/`; do not replace it with stock footage, AI imagery, or a separately
redrawn approximation.

## Visual direction already authored in the engine

- **Lighting:** afternoon sun from the upper-left; warm sun pool and restrained god rays; warm highlights balanced
  with cool teal/indigo shade. Preserve the original light direction and avoid adding extra lens flares.
- **Atmosphere:** layered blue-green distant hills and tree line, soft horizon haze, subtle cloud movement and
  restrained halation. Keep distant objects lighter, bluer and less contrasty than foreground objects.
- **Environment:** varied painted tree species, layered shrubs, a sloping meadow, a winding dusty path, flowers,
  detailed grass and foreground depth.
- **Animation:** one coherent wind field drives trunk lean, branch bending, leaf-cluster ripple, loose leaves and
  grass. Keep the motion smooth and natural; do not use a whole-frame jelly warp.
- **Camera:** the original 24-second slow push-in and rightward truck. Preserve the designed camera arc and
  parallax layers.

## Render target

- Composition: `Hillside-move`
- Frame: 1920 × 1080 (native Full HD composition; no upscaling)
- Frame rate: 30 fps
- Duration: 24 seconds (720 frames)
- Video: H.264, CRF 15
- Render concurrency: 2 to reduce memory pressure on the hosted runner

## Quality review

The GitHub Actions workflow exports three PNG checkpoints (start, middle and end) as well as the MP4. Review all
three images for canvas errors, clipped trees, lighting consistency and camera framing before treating the video as
final. CRF controls compression, not the detail of the underlying artwork; visual quality comes from the original
scene engine and its authored art direction.

## Run from a phone

Open the repository's Actions tab, choose **Cinematic anime hillside**, press **Run workflow**, and wait for the
run to finish. Download the `CodeFrames-Hillside-FullHD` artifact. It contains the MP4 and three PNG checkpoints.

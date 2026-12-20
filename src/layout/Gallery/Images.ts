const MAX_GALLERY_IMAGES = 30;

const imageSources = import.meta.glob('/src/assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  as: 'url',
}) as Record<string, string>;

const images = Object.entries(imageSources)
  .map(([path, source]) => {
    const filename = path.split('/').pop() ?? '';
    const match = filename.match(/^(\d+)\.(?:jpe?g|png|webp)$/i);

    return match
      ? { filename, number: Number(match[1]), source }
      : null;
  })
  .filter((image): image is NonNullable<typeof image> => image !== null)
  .sort((a, b) => a.number - b.number)
  .slice(0, MAX_GALLERY_IMAGES)
  .map(({ filename, source }) => ({
    alt: filename.replace(/\.[^.]+$/, ''),
    source,
    width: 640,
    height: 960,
  }));

export default images;

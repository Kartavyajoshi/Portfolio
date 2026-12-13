export default function githubPagesLoader({ src }: { src: string }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }
  if (basePath && src.startsWith(`${basePath}/`)) {
    return src;
  }
  return `${basePath}${src}`;
}

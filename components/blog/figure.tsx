import { RemoteImage } from "@/components/blog/remote-image";

export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-8 not-prose">
      <RemoteImage src={src} alt={alt} />
      {caption ? <figcaption className="mt-2 text-sm text-quiet">{caption}</figcaption> : null}
    </figure>
  );
}

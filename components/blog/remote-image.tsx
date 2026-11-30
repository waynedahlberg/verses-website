import type { ComponentProps } from "react";
import { cn } from "cn";

type RemoteImageProps = ComponentProps<"img">;

export function RemoteImage({ alt = "", className, ...props }: RemoteImageProps) {
  return (
    // Post images are remote URLs. The host is chosen per post, so they are not run through next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("h-auto w-full rounded-2xl", className)}
      {...props}
    />
  );
}

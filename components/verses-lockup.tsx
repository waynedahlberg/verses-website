import Image from "next/image";
import { cn } from "cn";

const VersesLockup = ({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) => {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/images/app-icon-256.png"
        alt=""
        width={256}
        height={256}
        className="size-8"
        priority={priority}
      />
      <span className="font-sans text-lg font-semibold tracking-tight">
        Verses
      </span>
    </span>
  );
};

export { VersesLockup };

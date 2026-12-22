import Image from "next/image";

type Props = { className?: string; light?: boolean };

/** The round PipzeFlip mark, purple or on white, for decoration only. */
export default function BrandMark({ className = "", light = false }: Props) {
  return (
    <Image
      src={light ? "/brand/mark-light.png" : "/brand/mark-circle.png"}
      alt=""
      aria-hidden="true"
      width={light ? 560 : 1080}
      height={light ? 560 : 1080}
      className={`rounded-full ${className}`}
    />
  );
}

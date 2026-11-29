import Image from "next/image"

export default function Wordmark({ className }: { className: string }) {
  return (
    <Image
      src="/wordmark.webp"
      alt="Inventashif Store"
      width={496}
      height={76}
      loading="eager"
      className={className}
    />
  )
}

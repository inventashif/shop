import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import Thumbnail from "../thumbnail"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
  title: string
  thumbnail?: string | null
}

const ImageGallery = ({ images, title, thumbnail }: ImageGalleryProps) => {
  if (!images.length) {
    return <Thumbnail thumbnail={thumbnail} alt={title} size="full" className="rounded-lg border border-rule" />
  }

  return (
    <div aria-label="Product photos" className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto small:grid small:grid-cols-2">
        {images.map((image, index) => {
          return (
            <div
              key={image.id}
              className="relative aspect-[5/4] w-full flex-none snap-start overflow-hidden rounded-lg border border-rule bg-white small:first:col-span-2"
              id={image.id}
            >
              {!!image.url && (
                <Image
                  src={image.url}
                  priority={index === 0}
                  className="object-contain p-3 small:p-5"
                  alt={images.length === 1 ? title : `${title}, photo ${index + 1}`}
                  fill
                  sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
                />
              )}
            </div>
          )
        })}
    </div>
  )
}

export default ImageGallery

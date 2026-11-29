const SkeletonProductPreview = () => {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-lg border border-rule bg-white motion-safe:animate-pulse">
      <div className="aspect-square bg-[#f1efe9]" />
      <div className="shop-card-copy">
        <div className="h-10 w-4/5 rounded bg-linen sm:h-12" />
        <div className="h-5 w-1/3 rounded bg-linen" />
      </div>
    </div>
  )
}

export default SkeletonProductPreview

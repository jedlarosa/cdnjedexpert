export default function BrandMark({ className = '' }) {
  return (
    <span className={className}>
      <img
        src="/images/xiv/xiv2.png"
        alt=""
        className="size-full object-contain mix-blend-multiply dark:hidden"
      />
      <img
        src="/images/xiv/xiv.jpg"
        alt=""
        className="hidden size-full object-contain mix-blend-screen dark:block"
      />
    </span>
  );
}

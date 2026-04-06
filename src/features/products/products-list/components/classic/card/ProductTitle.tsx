type ProductTitleProps = {
  title: string;
};

export function ProductTitle({ title }: ProductTitleProps) {
  return (
    <div className="min-h-[36px]">
      <p className="line-clamp-2 text-sm font-normal text-[var(--color-text-gray-900)]">
        {title}
      </p>
    </div>
  );
}




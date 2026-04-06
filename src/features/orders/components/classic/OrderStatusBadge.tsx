type OrderStatusBadgeProps = {
  status: string;
};

function normalizeStatus(status: string) {
  return status.trim().toLowerCase();
}

const baseClassName =
  'inline-flex items-center justify-center text-center leading-none rounded-[10px] pt-[9.5px] pr-[21px] pb-[8.5px] pl-[11px] text-xs font-semibold';

const variants: Record<string, { className: string; label?: string }> = {
  confirmed: {
    className: `${baseClassName} border border-[#B9F8CF] bg-[#F0FDF4] text-[#008236]`,
    label: 'Confirmed',
  },
  cancelled: {
    className: `${baseClassName} border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]`,
    label: 'Cancelled',
  },
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const key = normalizeStatus(status);
  const ui = variants[key] ?? {
    className: `${baseClassName} border border-border bg-muted text-foreground`,
  };

  return <span className={ui.className}>{ui.label ?? status}</span>;
}

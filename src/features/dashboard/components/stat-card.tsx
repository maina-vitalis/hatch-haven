type Props = { label: string; value: string; note?: string };

export function StatCard({ label, value, note }: Props) {
  return (
    <article className="flex flex-col gap-2 border bg-card p-6">
      <h2 className="type-label-md text-muted-foreground">{label}</h2>
      <p className="type-headline-md font-mono tabular-nums">{value}</p>
      {note && <p className="type-body-sm text-muted-foreground">{note}</p>}
    </article>
  );
}

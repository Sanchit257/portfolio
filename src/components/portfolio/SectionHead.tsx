export function SectionHead({
  plain,
  align = "left",
  tone = "dark",
}: {
  num?: string;
  code?: string;
  plain: string;
  align?: "left" | "right";
  tone?: "dark" | "light";
}) {
  const title = plain.toUpperCase();
  return (
    <header className="shead" data-fx data-align={align} data-tone={tone}>
      <h2 className="shead-title" data-text={title}>
        {title}
      </h2>
    </header>
  );
}

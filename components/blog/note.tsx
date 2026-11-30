export function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-2xl bg-primary px-6 py-5 text-primary-foreground not-prose [&_a]:underline [&_a]:underline-offset-2 [&_p]:mb-0 [&_p]:leading-[1.55]">
      {children}
    </aside>
  );
}

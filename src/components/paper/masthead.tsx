/** The running head on top of each editorial page: issue, byline, page number. */
export function Masthead({ page }: { page: string }) {
  return (
    <>
      <header className="flex items-center justify-between text-[length:calc(var(--spacing)*10.5)] tracking-[0.2em] uppercase max-lg:text-[length:calc(var(--spacing)*8.5)]">
        <span data-mast-item className="flex items-center gap-8">
          Issue 01 <span className="h-px w-12 bg-current" /> Jan 2027
        </span>
        <span data-mast-item className="font-serif tracking-[0.32em] max-lg:hidden">
          A personal portfolio by <span className="text-umber">Amaan Bhati</span>
        </span>
        <span data-mast-item>{page}</span>
      </header>
      <div data-mast-rule className="mt-12 h-px bg-graphite/80" />
    </>
  );
}

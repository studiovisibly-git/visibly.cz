/**
 * Scroll CTA se zalomenou šipkou dolů — jednotné na celém webu.
 * Tvar i rozměry podle originálu: text 15px/700, ikona 18px vpravo.
 */
type ScrollCtaProps = { children: React.ReactNode } & (
  | { href: string }
  | { onClick: React.MouseEventHandler<HTMLButtonElement> }
);

export function ScrollCta(props: ScrollCtaProps) {
  const content = (
    <>
      <span className="link-label">{props.children}</span>
      <svg
        className="scroll-cta__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M3.5 3.5H13.5V19.5" />
        <path d="M6.5 12.5L13.5 19.5L20.5 12.5" />
      </svg>
    </>
  );
  return "href" in props ? (
    <a href={props.href} className="scroll-cta">{content}</a>
  ) : (
    <button type="button" className="scroll-cta" onClick={props.onClick}>{content}</button>
  );
}

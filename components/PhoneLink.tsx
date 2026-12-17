import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export function PhoneLink({ className, placement }: { className?: string; placement?: string }) {
  return (
    <a
      href={PHONE_HREF}
      className={className}
      aria-label={`Zavolat na ${PHONE_DISPLAY}`}
      data-contact-action="phone"
      data-contact-placement={placement}
    >
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7.1 3.8 9.5 8l-1.7 2a14 14 0 0 0 6.2 6.2l2-1.7 4.2 2.4v2.2a1.8 1.8 0 0 1-2 1.8A17.2 17.2 0 0 1 3.1 5.8a1.8 1.8 0 0 1 1.8-2z" />
      </svg>
      <span className="link-label">{PHONE_DISPLAY}</span>
    </a>
  );
}

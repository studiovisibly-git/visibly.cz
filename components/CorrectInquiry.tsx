"use client";

/** Nezahodit rozpracované zadání přechodem na kontakt bez chybných položek. */
export function CorrectInquiry({ sectionId, describedBy }: { sectionId: string; describedBy?: string }) {
  function correct() {
    const field = document.getElementById(sectionId)?.querySelector<HTMLElement>('[aria-invalid="true"]:not(:disabled)');
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center" });
  }

  return (
    <button type="button" className="btn btn--solid btn--lg" aria-describedby={describedBy} onClick={correct}>
      Opravit zadání
    </button>
  );
}

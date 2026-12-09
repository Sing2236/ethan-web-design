'use client';

export function PrintButton() {
  return (
    <button
      className="invoice-print"
      type="button"
      onClick={() => window.print()}
    >
      Print / Save PDF
    </button>
  );
}

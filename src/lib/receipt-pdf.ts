/**
 * A one-page A4 PDF receipt, written by hand so it needs no PDF library. Uses the built-in Helvetica fonts, which cover Latin-1
 * only: any other character is printed as "?", so keep the text to values that are Latin (plan, amount, date, ids, emails).
 */
export type ReceiptDocument = { title: string; rows: [label: string, value: string][]; note: string };

const latin1 = (s: string) => s.replace(/[–—]/g, "-").replace(/[^\x20-\x7e\xa0-\xff]/g, "?");
const literal = (s: string) => `(${latin1(s).replace(/[\\()]/g, "\\$&")})`;

export function receiptPdf({ title, rows, note }: ReceiptDocument): Uint8Array<ArrayBuffer> {
  const text = (value: string, x: number, y: number, size: number, bold = false) =>
    `BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${y} Td ${literal(value)} Tj ET`;
  const rule = (y: number) => `56 ${y} m 539 ${y} l S`;

  let y = 660;
  const body = rows.flatMap(([label, value]) => {
    // Long values (email addresses) shrink to stay inside the 329pt column; bold Helvetica averages about 0.57em a character.
    const size = Math.min(11, Number((329 / (value.length * 0.57)).toFixed(1)));
    const line = [rule(y + 22), text(label, 56, y, 11), text(value, 210, y, size, true)];
    y -= 36;
    return line;
  });
  const content = [
    "0.831 0.980 0.118 rg 0 820 595 22 re f", // lime band
    "0.067 0.067 0.067 rg 0.067 0.067 0.067 RG 0.75 w",
    text("TIDYPIN", 56, 772, 13, true),
    text(title, 56, 718, 28),
    ...body,
    rule(y + 22),
    text(note, 56, y - 12, 10),
  ].join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];

  // Every character is a single byte (Latin-1), so string lengths are the byte offsets the xref table needs.
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((o, i) => {
    const at = pdf.length;
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
    return at;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf, (c) => c.charCodeAt(0));
}

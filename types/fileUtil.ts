export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getFileExtension(name: string): string {
  return name.split(".").pop()?.toLowerCase() || "";
}

export function getFileTypeLabel(ext: string): string {
  const map: Record<string, string> = {
    dwg: "DWG", dxf: "DXF", rvt: "RVT", ifc: "IFC", skp: "SKP",
    pdf: "PDF", docx: "DOC", xlsx: "XLS",
    jpg: "IMG", jpeg: "IMG", png: "IMG", svg: "SVG",
    zip: "ZIP",
  };
  return map[ext] || "FILE";
}

export function getFileIconColor(ext: string): string {
  const map: Record<string, string> = {
    dwg: "#E74C3C", dxf: "#E74C3C", rvt: "#3498DB", ifc: "#2ECC71", skp: "#F39C12",
    pdf: "#E74C3C", docx: "#2B5797", xlsx: "#217346",
    jpg: "#8E44AD", png: "#8E44AD", svg: "#E67E22",
    zip: "#95A5A6",
  };
  return map[ext] || "#7F8C8D";
}

export const FILE_STATUS = {
  draft: { label: "Brouillon", bg: "#E0E3E5", text: "#424750", dot: "#9CA3AF" },
  in_review: { label: "En révision", bg: "#FEF3C7", text: "#92400E", dot: "#F59E0B" },
  approved: { label: "Validé", bg: "#D1FAE5", text: "#064E3B", dot: "#10B981" },
  rejected: { label: "Rejeté", bg: "#FBDBDE", text: "#BA1A1A", dot: "#EF4444" },
  obsolete: { label: "Obsolète", bg: "#F3F4F6", text: "#9CA3AF", dot: "#D1D5DB" },
};
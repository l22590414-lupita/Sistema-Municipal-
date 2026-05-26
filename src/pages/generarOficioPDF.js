import jsPDF from "jspdf";

export function generarOficioPDF(s) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // =========================
  // 🏛️ ENCABEZADO OFICIAL
  // =========================
  doc.setFillColor(122, 31, 43);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text("H. AYUNTAMIENTO MUNICIPAL", pageWidth / 2, 15, { align: "center" });

  doc.setFontSize(11);
  doc.text("Dirección de Atención Ciudadana", pageWidth / 2, 25, { align: "center" });

  doc.setFontSize(10);
  doc.text("Sistema de Gestión de Solicitudes", pageWidth / 2, 33, { align: "center" });

  // =========================
  // RESET COLOR
  // =========================
  doc.setTextColor(0, 0, 0);

  // =========================
  // 📅 FECHA
  // =========================
  const fecha = new Date().toLocaleDateString("es-MX");

  let y = 55;

  // =========================
  // 📄 DATOS OFICIO
  // =========================
  doc.setFontSize(11);
  doc.text(`OFICIO N°: ${s.folio}`, 20, y);
  y += 8;

  doc.text(`ASUNTO: Atención a solicitud ciudadana`, 20, y);
  y += 8;

  doc.text(`FECHA: ${fecha}`, 20, y);

  // =========================
  // 👤 DESTINATARIO
  // =========================
  y += 15;
  doc.text(`C. ${s.nombre}`, 20, y);
  y += 6;
  doc.text("P R E S E N T E", 20, y);

  // =========================
  // 🧾 CUERPO
  // =========================
  y += 15;

  const cuerpo = `
Por medio del presente se informa que la solicitud registrada bajo el folio ${s.folio},
correspondiente al tipo de trámite "${s.tipo}", ha sido recibida y canalizada al departamento de
${s.departamento}.

Estado actual de la solicitud: ${s.estado}.

Descripción:
${s.descripcion || ""}

Sin más por el momento, quedamos a sus órdenes para cualquier aclaración o seguimiento.
`;

  const texto = doc.splitTextToSize(cuerpo, 170);
  doc.text(texto, 20, y);

  // =========================
  // ✍️ FIRMA
  // =========================
  y = 250;

  doc.text("ATENTAMENTE", pageWidth / 2, y, { align: "center" });

  y += 15;
  doc.text("______________________________", pageWidth / 2, y, { align: "center" });

  y += 6;
  doc.text("Dirección de Atención Ciudadana", pageWidth / 2, y, { align: "center" });

  // =========================
  // DESCARGA
  // =========================
  doc.save(`OFICIO_${s.folio}.pdf`);
}
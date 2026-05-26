import jsPDF from "jspdf";

export function generarSolicitudCiudadanoPDF(s) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // =========================
  // 🏛️ ENCABEZADO
  // =========================
  doc.setFillColor(122, 31, 43);
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text("COMPROBANTE DE SOLICITUD", pageWidth / 2, 15, { align: "center" });

  doc.setFontSize(10);
  doc.text("Sistema de Atención Ciudadana", pageWidth / 2, 25, { align: "center" });

  // =========================
  // RESET COLOR
  // =========================
  doc.setTextColor(0, 0, 0);

  let y = 50;

  const fecha = new Date().toLocaleDateString("es-MX");

  // =========================
  // 📄 DATOS
  // =========================
  doc.setFontSize(11);
  doc.text(`Folio: ${s.folio}`, 20, y);
  y += 10;

  doc.text(`Fecha: ${fecha}`, 20, y);
  y += 10;

  doc.text(`Nombre: ${s.nombre}`, 20, y);
  y += 10;

  doc.text(`Teléfono: ${s.telefono}`, 20, y);
  y += 10;

  doc.text(`Tipo de solicitud: ${s.tipo}`, 20, y);
  y += 10;

  doc.text(`Departamento asignado: ${s.departamento}`, 20, y);
  y += 10;

  doc.text(`Estado: ${s.estado}`, 20, y);
  y += 15;

  // =========================
  // 🧾 DESCRIPCIÓN
  // =========================
  doc.text("Descripción:", 20, y);
  y += 8;

  const texto = doc.splitTextToSize(s.descripcion || "", 170);
  doc.text(texto, 20, y);

  // =========================
  // 📌 PIE
  // =========================
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text("Este documento es un comprobante de registro de solicitud", 20, 285);

  doc.save(`COMPROBANTE_${s.folio}.pdf`);
}
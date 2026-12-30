// Tempel di Google Sheets > Ekstensi > Apps Script
const sheet = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
const json = data => ContentService.createTextOutput(JSON.stringify(data))
  .setMimeType(ContentService.MimeType.JSON);

// Cegah teks dibaca sebagai rumus spreadsheet
const aman = (v, max) => {
  const s = String(v || "").trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
};

function doGet() {
  const rows = sheet().getDataRange().getValues().filter(r => r[1]);
  return json(rows.slice(-100).map(r => ({ nama: r[1], hadir: r[2], ucapan: r[3] })));
}

function doPost(e) {
  const p = e.parameter;
  if (!p.nama || !p.ucapan) return json({ ok: false });
  sheet().appendRow([new Date(), aman(p.nama, 60), aman(p.hadir, 20), aman(p.ucapan, 300)]);
  return json({ ok: true });
}

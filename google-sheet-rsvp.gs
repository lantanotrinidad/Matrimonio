// Pegar en la hoja de Google: Extensiones → Apps Script. Ver README.md.
// Las confirmaciones van a la primera pestaña; canciones y mensajes a su propia pestaña (se crea sola).
const TABS = {
  rsvp: {
    name: null,
    headers: [
      'Fecha', 'Nombre', 'Asiste', 'Acompañantes', 'Nombres de acompañantes',
      'Restricciones alimentarias', 'Traslado desde Benevento', 'Noches de alojamiento', 'Idioma'
    ]
  },
  cancion: { name: 'Canciones', headers: ['Fecha', 'Canción', 'Idioma'] },
  mensaje: { name: 'Mensajes', headers: ['Fecha', 'Nombre', 'Mensaje', 'Idioma'] }
};

// Ejecútala desde el editor (desplegable junto a "Run") para ver el enlace de la hoja en el registro.
function verHoja() {
  Logger.log(SpreadsheetApp.getActiveSpreadsheet().getUrl());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const tab = TABS[data._tipo] || TABS.rsvp;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = tab.name ? (ss.getSheetByName(tab.name) || ss.insertSheet(tab.name)) : ss.getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(tab.headers);
      sheet.setFrozenRows(1);
    }
    // Un apóstrofo delante evita que un texto que empieza por "=" se lea como fórmula.
    const row = tab.headers.slice(1).map((h) => String(data[h] ?? '').replace(/^([=+\-@])/, "'$1"));
    sheet.appendRow([new Date()].concat(row));
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

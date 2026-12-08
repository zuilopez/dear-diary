// Google Apps Script behind Daily Log (Sheet > Extensions > Apps Script).
// SECRET is set only in the Apps Script editor. Never commit the real value.
const SECRET = 'DOI-CHUOI-NAY';
const SHEET = 'Sheet1';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.key !== SECRET) return out({error: 'forbidden'});
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const tags = (d.tags || []).join(',');
  if (d.action === 'tags') {
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i > 0; i--) {
      const at = rows[i][0] instanceof Date ? rows[i][0].toISOString() : String(rows[i][0]);
      if (at === d.at && String(rows[i][3]) === d.text) {
        sh.getRange(i + 1, 3).setNumberFormat('@').setValue(tags);
        return out({ok: true});
      }
    }
    return out({error: 'not found'});
  }
  const at = new Date();
  const day = Utilities.formatDate(at, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  sh.getRange(sh.getLastRow() + 1, 1, 1, 2).setNumberFormat('@');
  sh.appendRow([at.toISOString(), day, tags, d.text]);
  return out({ok: true});
}

function doGet(e) {
  if (e.parameter.key !== SECRET) return out({error: 'forbidden'});
  const rows = SpreadsheetApp.getActive().getSheetByName(SHEET).getDataRange().getValues().slice(1);
  // v: 2 tells the app this script can edit tags
  return out(rows.map(r => ({at: r[0], day: r[1], tags: r[2], text: r[3], v: 2})));
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

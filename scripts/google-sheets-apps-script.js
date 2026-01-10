// Google Apps Script for Dream Taiwan Sheets Webhook
// Deploy as Web App (POST only)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.name || '',
    data.phone || '',
    data.email || '',
    data.goal || '',
    data.timeline || '',
    data.notes || ''
  ]);
  return ContentService.createTextOutput('OK');
}

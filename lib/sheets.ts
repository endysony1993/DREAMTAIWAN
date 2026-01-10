export async function sendToSheets(data: any) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) throw new Error('Sheets webhook URL missing');
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

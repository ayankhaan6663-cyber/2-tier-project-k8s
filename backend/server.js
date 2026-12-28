const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA = path.join(process.env.DATA_DIR || './data', 'enquiries.json');
fs.mkdirSync(path.dirname(DATA), { recursive: true });

const courses = [
  { id: 'math', name: 'Mathematics', level: 'Grades 6–10', duration: '12 months' },
  { id: 'sci', name: 'Science', level: 'Grades 6–10', duration: '12 months' },
  { id: 'eng', name: 'Spoken English', level: 'All ages', duration: '3 months' },
  { id: 'code', name: 'Computer Programming', level: 'Beginners', duration: '6 months' },
];

const load = () => {
  try { return JSON.parse(fs.readFileSync(DATA, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return []; throw e; }
};
const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/health') return send(res, 200, { status: 'ok' });
  if (req.method === 'GET' && req.url === '/api/courses') return send(res, 200, courses);
  if (req.method === 'POST' && req.url === '/api/enquiries') {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 10000) req.destroy(); });
    req.on('end', () => {
      try {
        const { name, phone, course } = JSON.parse(raw);
        if (!String(name || '').trim() || !/^[0-9+ -]{7,15}$/.test(phone || '') || !courses.some(c => c.id === course))
          return send(res, 400, { error: 'Enter your name, a valid phone number and a course.' });
        const all = load();
        all.push({ name: String(name).trim().slice(0, 80), phone, course, at: new Date().toISOString() });
        fs.writeFileSync(DATA, JSON.stringify(all, null, 2));
        send(res, 201, { message: 'Enquiry sent. We will call you soon.' });
      } catch {
        send(res, 400, { error: 'Could not save your enquiry. Please try again.' });
      }
    });
    return;
  }
  send(res, 404, { error: 'Not found' });
}).listen(PORT, () => console.log(`API on ${PORT}`));

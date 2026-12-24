const http = require('http');
const port = process.env.PORT || 3000;

function send(res, code, obj) {
  res.writeHead(code, {'Content-Type':'application/json'});
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    return send(res, 200, {ok:true, message:'BLACK COMMANDO backend running'});
  }
  let body = '';
  req.on('data', c => body += c);
  req.on('end', () => {
    let data = {};
    try { data = JSON.parse(body || '{}'); } catch(e) {}
    if (req.method === 'POST' && req.url === '/api/chat') {
      return send(res, 200, {reply: 'Backend connected successfully. You said: ' + (data.message || '')});
    }
    if (req.method === 'POST' && req.url === '/api/screen-call') {
      return send(res, 200, {
        riskLevel: 'Unknown',
        recommendedAction: 'Ask caller identity and do not share OTP or bank details.',
        summary: 'Test backend response for ' + (data.phoneNumber || 'unknown number')
      });
    }
    send(res, 404, {error:'Not found'});
  });
});

server.listen(port, () => console.log('Running on ' + port));

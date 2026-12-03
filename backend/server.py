from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json, subprocess, os
PORT=8731
class H(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path=='/api/status':
            self.send_response(200); self.send_header('Content-Type','application/json'); self.end_headers()
            self.wfile.write(json.dumps({'ok':True}).encode()); return
        return super().do_GET()
    def do_POST(self):
        n=int(self.headers.get('Content-Length',0)); body=json.loads(self.rfile.read(n) or b'{}')
        if self.path=='/api/power':
            subprocess.run(['systemctl','poweroff'])
        self.send_response(200); self.send_header('Content-Type','application/json'); self.end_headers()
        self.wfile.write(b'{"ok":true}')
if __name__=='__main__':
    os.chdir(os.path.dirname(__file__)+'/../frontend')
    ThreadingHTTPServer(('127.0.0.1',PORT),H).serve_forever()

"""Yerel geliştirme sunucusu (önbelleksiz). Kullanım: python3 tools/serve.py [port]"""
import http.server, os, sys, functools

class NoCache(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.svg': 'image/svg+xml'}
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
handler = functools.partial(NoCache, directory=root)
print(f'Kaplumbağa Quiz → http://localhost:{port}  (durdurmak için Ctrl+C)')
http.server.ThreadingHTTPServer(('127.0.0.1', port), handler).serve_forever()

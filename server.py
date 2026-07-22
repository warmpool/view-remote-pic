import os
import json
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler


def create_files_json() -> None:
    images = []
    image_exts = ("jpg", "jpeg", "png", "gif")

    def walk_dir(dirname: str, n_nest: int) -> None:
        if n_nest >= 50:
            raise ValueError(f"reached maximum nesting level n_nest = {n_nest}")

        for root, dirs, files in os.walk(dirname):
            for file in files:
                if file.lower().endswith(image_exts):
                    filepath = os.path.join(root, file)
                    if filepath not in images:
                        images.append(filepath)

            for dir in dirs:
                walk_dir(os.path.join(root, dir), n_nest + 1)

    path = "./files.json"
    walk_dir("./", 0)

    print(f"found {len(images)} images")
    images.sort()

    with open(path, "w") as f:
        json.dump(images, f)


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/refresh":
            # Trigger function when browser hits /refresh
            create_files_json()

            # Respond with a simple message
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"Refreshed")

        else:
            super().do_GET()


if __name__ == "__main__":
    create_files_json()
    PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    HTTPServer(("0.0.0.0", PORT), Handler).serve_forever()

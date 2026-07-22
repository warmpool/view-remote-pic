# view-remote-pic

A lightweight tool for viewing images on a remote machine via SSH tunneling and a web browser.

## Overview

This project sets up an SSH tunnel to a remote server, runs a Python HTTP server on the remote end, and serves images to a local web browser. You can browse directories, filter by folder, and navigate images using keyboard arrows.

## Requirements

- Python 3
- SSH access to the remote machine
- A web browser

## Setup

1. Edit `view_remote.sh` and set the following variables:

   ```bash
   REMOTE_USER_HOST="user@hostname"
   REMOTE_IMAGE_DIR="/path/to/images"
   ```

2. Copy the other 3 files `server.py` `index.html` `viewer.js` to the remote machine at `/path/to/images`

3. Run the script:

   ```bash
   chmod +x view_remote.sh
   ./view_remote.sh
   ```

   This will:
   - Create an SSH tunnel from `localhost:8000` to the remote port `7523`
   - Start the Python server on the remote machine
   - Open your browser to `http://localhost:8000`

   Use `-n` flag to skip opening the browser automatically:

   ```bash
   ./view_remote.sh -n
   ```

## Usage

- **Directory filter**: Select a folder from the dropdown to filter images.
- **Refresh**: Click "Refresh File List" to rescan the remote directory.
- **Navigation**: Use `Left` and `Right` arrow keys to cycle through images.

## Files

| File | Description |
|------|-------------|
| `view_remote.sh` | Shell script that sets up SSH tunnel and starts remote server |
| `server.py` | Python HTTP server that scans for images and serves them |
| `index.html` | Web interface for viewing images |
| `viewer.js` | Frontend logic for browsing and navigating images |

## License

[MIT](LICENSE)

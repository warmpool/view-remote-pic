#!/usr/bin/env bash

if [[ "$1" == "-n" ]]; then
    noweb=1
else
    noweb=0
fi

# ========================
# Configuration
# ========================
REMOTE_USER_HOST=""
REMOTE_IMAGE_DIR=""

LOCAL_PORT=8000
REMOTE_PORT=7523

# ========================
# SSH tunnel + remote server
# ========================
ssh -v -L ${LOCAL_PORT}:localhost:${REMOTE_PORT} \
    ${REMOTE_USER_HOST} \
    "cd ${REMOTE_IMAGE_DIR} && python3 server.py ${REMOTE_PORT}" &

SSH_PID=$!
# ========================
# Cleanup on exit
# ========================
trap "kill $SSH_PID" EXIT


if [[ "$noweb" == 0 ]]; then
    # Browser command (auto-detect)
    if command -v xdg-open >/dev/null; then
        OPEN_CMD="xdg-open"
    elif command -v open >/dev/null; then
        OPEN_CMD="open"
    elif command -v wslview >/dev/null; then
        OPEN_CMD="wslview"
    else
        OPEN_CMD=""
    fi

    # Give server time to start
    sleep 2

    # ========================
    # Open browser
    # ========================
    if [ -n "$OPEN_CMD" ]; then
        $OPEN_CMD "http://localhost:${LOCAL_PORT}"
    else
        echo "Open http://localhost:${LOCAL_PORT} manually in your browser."
    fi
fi

wait


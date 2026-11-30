#!/bin/sh
# Starts the local editor from anywhere inside the project.
cd "$(dirname "$0")/.." || exit 1
exec node admin-server/server.js

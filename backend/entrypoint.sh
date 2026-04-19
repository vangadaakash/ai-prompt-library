#!/bin/sh

# exit immediately if a command exits with a non-zero status
set -e

echo "Running migrations..."
python manage.py migrate --noinput || echo "Migrations failed. Maybe database is not ready or no models yet. Skipping."

echo "Starting server..."
exec python manage.py runserver 0.0.0.0:8000

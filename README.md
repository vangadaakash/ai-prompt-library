# AI Prompt Library Application ✨

A full-stack web application for storing, managing, and viewing AI image generation prompts. Designed with an emphasis on clean architecture, modern aesthetics, and ease of deployment.

## Features Let 
- **Modern Premium Interface**: Utilizing Vanilla CSS with a responsive layout, dark mode aesthetic, smooth gradients, and glassmorphism elements.
- **Library View**: See all your AI prompts with at-a-glance complexity scoring.
- **Prompt Details**: View detailed multi-line prompts and track true hit view counts backed by Redis.
- **Reactive Forms**: Add new prompts with client-side and server-side validaton.
- **Dockerized Ready**: Fully containerized environment orchestrating Angular, Django, PostgreSQL, and Redis.

## Tech Stack
- **Frontend**: Angular 18 (Standalone Components)
- **Backend**: Python 3.10 with Django 6.0 (No DRF, raw JSON endpoints)
- **Database**: PostgreSQL (Falls back to SQLite gracefully for local dev without Docker)
- **Cache**: Redis
- **Infra**: Docker & Docker Compose

## Architecture Decisions

1. **Django without DRF**:
   The challenge requested "Django, not DRF". I implemented `django.http.JsonResponse` and standard model serialization methods `to_dict()` directly to keep the API layer lightweight and conform strict to requirements.

2. **Decoupled Frontend / Vanilla CSS**:
   Angular standalone components are used with a beautiful vanilla CSS methodology. Tailwind was intentionally omitted as per the advanced constraint preferences, substituting it with a custom premium design system in `styles.css`.

3. **Redis Source of Truth**:
   PostgreSQL stores the persistent `Prompt` data, while Redis stores the `view_count`. When retrieving a Prompt, its count is atomically incremented via Redis `INCR`, guaranteeing consistency even under heavy load. If Redis goes down, the backend decays gracefully maintaining service stability.

4. **Environment-driven DB Routing**:
   Although Docker is intended for the primary launch, the Django `settings.py` includes logic to default to a local SQLite database if Postgres env parameters don't exist, helping local non-docker testing.

## Setup & Running Locally

### Using Docker Compose (Recommended)

Make sure you have Docker Desktop installed and running.

1. Clone the repository.
   ```bash
   git clone <repo_url> ai-prompt-library
   cd ai-prompt-library
   ```

2. Build and start the containers.
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - **Frontend**: Navigate to http://localhost:4200
   - **Backend API**: http://localhost:8000/api/prompts/

*Note: The Django backend automatically runs migrations on startup via `entrypoint.sh`.*

### Manual / Local Run (Without Docker)

**Backend:**
```bash
cd backend
python -m venv venv
# Activate venv: .\venv\Scripts\activate OR source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```
*(By default, this will use an SQLite database if DB_NAME env var is not set, and a mock caching mechanism if Redis is offline).*

**Frontend:**
```bash
cd frontend
npm install
ng serve
```
Navigate to http://localhost:4200.

---
*Developed for the Full-Stack Developer Assessment.*

# EduSpark study app

The root `index.html` app is a static, browser-friendly study dashboard. It includes
topic-specific SVG previews for each sample lesson, quizzes, flashcards, progress
tracking, and short guidance on active recall, spaced practice, interleaving, and rest.
Its demo progress is stored in browser `localStorage`.

The supporting examples are organized by responsibility rather than mixed into the
browser scripts:

| Language | Location | Responsibility |
| --- | --- | --- |
| Python | `backend/python/` | FastAPI health and lesson study-pack endpoints |
| Rust | `backend/rust/` | Spaced-repetition card scheduling |
| TypeScript | `backend/typescript/` | Validated session XP and streak rewards |
| Go | `backend/go/` | Concurrent study-room score API |
| Dart | `mobile/flutter/lib/` | Accessible animated flashcard widget |
| SQL | `database/schema.sql` | PostgreSQL users, lessons, reviews, and mastery data |

These are starter components; the static browser app does not call the API services
yet. The Go room and FastAPI study-pack examples run independently and can be wired
to a deployment when its authentication, persistence, and hosting choices are set.

## Run the browser app

Open `index.html` in a browser. No build step is required.

## Run the Python API

From `backend/python/`, install `requirements.txt`, then run:

```powershell
python -m uvicorn main:app --reload
```

Run its tests from the same directory with `python -m pytest`.

## Run the Go study-room API

From `backend/go/`:

```powershell
go test ./...
go run .
```

The service listens on port 8080. It exposes `GET /health`, `GET /room`, and
`POST /room` with a JSON body such as `{"userId":"student-1","points":10}`.

The Rust crate has unit tests with `cargo test` from `backend/rust/`. The TypeScript
rewards module is dependency-free. The Flutter widget is intended to be imported
into a Flutter app. Apply `database/schema.sql` to a PostgreSQL database with
permission to create the `pgcrypto` extension.

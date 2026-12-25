# The Journal Studio
*A little space for everything on your mind.*

A personal notes manager styled as an editorial journal, with PIP, an original paper mascot. Built for DInterns Full Stack Development Internship, Task 01.

## Features
Create, read, edit and delete notes; search titles and content; sort by newest, oldest or recently updated; pin; archive; Trash with restore; character count and validation; responsive layout; six PIP poses.

## Technology
React 18, Vite, Axios, Lucide, React Hot Toast, plain CSS · Node.js, Express 5 · MongoDB, Mongoose

## Screenshots
![Dashboard](screenshots/dashboard.png)

![Mobile](screenshots/mobile.png)

## Folder structure
    client/  public/  src/{assets,components,hooks,pages,services,utils}, App.jsx, main.jsx, index.css
    server/  config/ controllers/ middleware/ models/ routes/ tests/  app.js server.js

## Install (Windows 11, PowerShell)
Install Node.js 20 LTS or newer, then in the project folder:

    npm.cmd run install:all
    Copy-Item server\.env.example server\.env

## MongoDB
**Atlas (cloud):** create a free cluster at mongodb.com/atlas, add a database user, allow your IP under Network Access, choose Connect > Drivers and copy the string. Put it in `server\.env`, adding the database name:

    MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/journal_studio

**Local:** install MongoDB Community Server as a Windows service and keep the default value.

## Environment variables (server/.env)
| Name | Meaning | Default |
|---|---|---|
| PORT | API port | 5000 |
| MONGODB_URI | Connection string | required |
| CLIENT_ORIGIN | Allowed CORS origin | http://localhost:5173 |

## Run
Backend (terminal 1): `npm.cmd run server`

Frontend (terminal 2): `npm.cmd run client`, then open http://localhost:5173

API tests (local MongoDB, or set `$env:TEST_MONGODB_URI`): `npm.cmd test --prefix server`. The test database is erased, so never point it at real data.

## REST API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/notes | List. Query: `search`, `sort=newest\|oldest\|updated`, `pinned`, `archived`, `trashed` |
| GET | /api/notes/:id | One note |
| POST | /api/notes | Create `{title, content}` (201) |
| PUT | /api/notes/:id | Update text, `isPinned`, `isArchived`, `isTrashed` |
| DELETE | /api/notes/:id | Delete permanently |

Errors return `{ "message": "..." }` with status 400, 404 or 500.

## Upload to GitHub
Create an empty repository named `dintern_notes_manager`, then:

    git init
    git add .
    git commit -m "The Journal Studio"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/dintern_notes_manager.git
    git push -u origin main

## Future enhancements
User accounts, tags, Markdown, automatic draft saving, pagination, export to PDF.

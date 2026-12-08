# SpamReaper

SpamReaper is a web app that finds likely spam in your Gmail inbox, lets you review it, and moves it to the Gmail Trash.

It started as an Android app (Kivy) and was rebuilt as a web app. It is a personal project, built to run on your own computer for one person.

## What it does

- Scans your inbox and flags emails that look like spam, using a keyword list
- Shows flagged emails with the number of days left before they are trashed
- Lets you **Keep** or **Trash** emails, one at a time or in bulk
- Search and filter by urgency: Urgent, Soon, Later
- Can trash old flagged emails automatically (you can turn this off)
- Shows a browser reminder once a day (only while the page is open)
- Only lets the owner's Google account log in

**Still in progress:** the History screen. A Settings screen and a Log out button are not built yet.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS v4, React Router |
| Backend | Python, FastAPI, SQLite |
| Email | Gmail REST API with Google OAuth 2.0 |

## Project layout

```
Frontend/          React app
backend/
  api/             Routes, request and response models
  auth/            Google login and session
  gmail/           Reads, trashes and restores emails
  notifications/   Reminders
  scheduler/       Background scan and auto-delete
  settings/        Reads and saves config.json
  spam/            Spam detection and retention rules
  storage/         SQLite database
  main.py          Starts the API
```

## Setup

You need Python 3.11 or newer, Node.js, and a Google account.

### 1. Google Cloud

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Enable the **Gmail API**.
3. Set up the consent screen and add your email as a test user.
4. Create an OAuth client of type **Web application**.
5. Add this redirect URI: `http://localhost:8000/api/auth/callback`
6. Download the JSON file and save it as `backend/web_client_secret.json`.

### 2. Backend

These commands are for Windows.

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn requests itsdangerous python-dotenv
```

Make a session key:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Create `backend/.env`:

```
SESSION_SECRET_KEY=paste-your-key-here
OWNER_EMAIL=you@gmail.com
```

**Before the first run**, open `backend/config.json` and set `"auto_delete_enabled": false` while you try the app out. It is on by default.

Start the server from inside the `backend` folder:

```bash
uvicorn main:app --reload
```

### 3. Frontend

Create `Frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:8000
```

Then run:

```bash
cd Frontend
npm install
npm run dev
```

Open http://localhost:5173 and click **Connect Gmail**.

## Settings

Settings live in `backend/config.json`.

| Setting | Meaning | Default |
|---|---|---|
| `days_before_deletion` | Days an email waits before it is trashed (1 to 365) | 5 |
| `scan_interval_hours` | How often the background job runs (1 to 168) | 24 |
| `spam_keywords` | Words and phrases that mark an email as spam | built-in list |
| `auto_delete_enabled` | Trash old flagged emails automatically | `true` |

## API

Interactive docs: http://localhost:8000/docs

All data routes need you to be logged in.

| Method | Path | What it does |
|---|---|---|
| GET | `/api/auth/login` | Start the Google login |
| GET | `/api/auth/callback` | Google returns here |
| GET | `/api/auth/me` | Your name, picture and email |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/flagged` | List flagged emails |
| POST | `/api/scan` | Scan the inbox now |
| POST | `/api/keep/{email_id}`, `/api/keep/bulk` | Keep emails |
| POST | `/api/trash/{email_id}`, `/api/trash/bulk` | Move emails to Trash |
| POST | `/api/untrash/{email_id}`, `/api/untrash/bulk` | Restore emails |
| GET | `/api/history` | What was kept or trashed |
| DELETE | `/api/history/{sms_id}`, `/api/history` | Remove one entry, or all |
| GET | `/api/reminders` | Emails to remind you about |
| GET, POST | `/api/settings` | Read or change settings |

## Safety notes

- This app acts on your **real** Gmail. Trashed emails stay in Gmail Trash for about 30 days.
- Never commit `.env`, `web_client_secret.json`, `gmail_token.json` or `spamreaper.db`.
- It is **not ready to be put online**. It needs HTTPS and secure cookies, and the `/docs` page should be hidden first.

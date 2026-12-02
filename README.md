# Pavan Parmar Portfolio

A responsive portfolio built with HTML, CSS, JavaScript, Bootstrap 5, and a Django + SQLite backend for contact messages.

## Run locally

From the project directory in PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. Contact form messages are saved to the local `db.sqlite3` database.

## View saved messages

1. Open `http://127.0.0.1:8000/admin/`.
2. Sign in using the superuser account created above.
3. Open **Contact messages**.

The database file is excluded from Git so private submissions are not uploaded to the repository.

## Contact form behavior

The form validates input in the browser and on the server. Django protects submissions with CSRF validation. Successful messages are stored in SQL; the form does not email them automatically.

## Personal details and assets

- Contact links: edit `portfolioConfig` in `js/script.js`.
- Profile photo: replace `images/profile.jpg`.
- Projects and certificates: edit `projects.html`.

## Deployment

GitHub Pages only serves static files and cannot run Django or SQLite. To save real visitor submissions, deploy this project to a Django-capable host and configure production settings, a secret key, allowed hosts, and a persistent database. Do not use the development server or SQLite on an ephemeral production host.

## Update source on GitHub

```bash
git add .
git commit -m "Update portfolio"
git push
```

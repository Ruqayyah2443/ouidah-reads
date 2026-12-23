# Ouidah Reads

A small app for the Ouidah Reads community library. Members can see the books and borrow one that is available. The librarian can see who has each book in the Django admin (Loans list).

Built with plain Django (function views and JsonResponse) for the backend, and React (Vite) for the frontend.

## 1. How to run

### Backend
```
cd backend
python -m venv venv
venv\Scripts\activate
pip install django django-cors-headers
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Runs on http://localhost:8000. Admin page: http://localhost:8000/admin
Books endpoint: http://localhost:8000/api/books/
Borrow endpoint (POST only): http://localhost:8000/api/borrow/

### Frontend (in a second terminal)
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

### Test
```
cd backend
python manage.py test
```

Note: the database file (db.sqlite3) is not on GitHub, so after `migrate` the library is empty. Add books and members in the admin.

## 2. Video
https://drive.google.com/file/d/19kaNLRaKjc874j-GIoT3D0pAc8i35Cx2/view?usp=sharing

## What the app does
- Book (title, author, available), Member (name, email) and Loan (member, book, borrowed_at) models, all registered in the admin.
- `GET /api/books/` returns all books as JSON.
- `POST /api/borrow/` takes `member_id` and `book_id` in the JSON body and replies:
  - 405 if the request is not POST
  - 404 if the member or the book does not exist
  - 400 "This book is already on loan" if the book is not available
  - 201 "Borrowed" otherwise (creates the Loan and sets available to False)
- The React page shows loading and error messages, each book's title and author, "Available" or "On loan", and a Borrow button only on available books. Clicking Borrow shows Django's message and reloads the books. It uses `MEMBER_ID = 1` for the member who borrows.

## My AI prompts
I used Claude to guide me step by step, because I did not know backend before this. I also used ChatGPT to explain parts of the backend code in simpler words.

1. I gave Claude the assessment brief, my Week 3 plan and the Pulse Fitness follow-along slides, and asked it to guide me through the frontend and backend step by step, explaining in detail.
2. I asked what the commands for setting up the project meant (`pip install`, `startproject`, `startapp`).
3. I asked what to do when I got errors, for example the password not working in the admin, "No changes detected" when migrating, and the `npm install` error about `package.json`.
4. I asked how to set up CORS, how to commit while the servers keep running.
5. I asked for the React code in small parts with explanations, and then asked for the Borrow button, the messages when there are no books, and some colour.
6. I asked how to test the 405, 404, 400 and 201 replies and where to change a book to unavailable in the admin.
7. I asked Claude to write the one test, and how to make it fail on purpose.
8. In ChatGPT I asked: 
- for a detailed explaination of the codes in model.py.
- meaning of db.sqlite3 in backend, why can't it be included in github

## What AI got wrong, and what I changed
- Claude said my Loan model was missing after I ran `makemigrations`. I checked the migration file and the model was there, so I did not change anything and told it.
- Claude's first setup steps did not tell me to ignore `db.sqlite3`, so my database was committed. I removed it from Git and added it to `.gitignore`.
- The default Vite styles in `index.css` and `App.css` would have clashed with the new design, so I replaced them.
- The CORS settings were missing from my `settings.py`. I noticed this and added them.
- I changed the code I was given: ADD YOUR OWN CHANGES HERE (for example, `unique=True` on the Member email, `max_length=225` on the book title).
- I read the code before running it, and I did not add anything the librarian did not ask for. Payments, fines, e-books, reminders and extra user types are not included.

## Open questions for the librarian
- How many days can a member keep a book?
- Can a member borrow more than one book at a time?
- Does the library have more than one copy of some titles?
- How should a book become available again when it is returned? (Not built, because it was not asked for. For now the librarian can change it in the admin.)
- Should members log in? (For now the page uses a fixed `MEMBER_ID = 1`.)
- Should the librarian be able to remove a book from the catalogue?
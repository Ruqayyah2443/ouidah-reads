import { useState, useEffect } from "react";
import "./App.css";

const MEMBER_ID = 1;
const API = "http://localhost:8000/api";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  function loadBooks() {
    fetch(API + "/books/")
      .then((res) => {
        if (!res.ok) throw new Error("Server replied " + res.status);
        return res.json();
      })
      .then((data) => {
        setBooks(data.books);
        setError("");
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is Django running?");
        setLoading(false);
      });
  }

  useEffect(() => {
    loadBooks();
  }, []);

  function borrowBook(bookId) {
    fetch(API + "/borrow/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ member_id: MEMBER_ID, book_id: bookId }),
    })
      .then((res) =>
        res.json().then((data) => setMessage({ text: data.message, ok: res.ok }))
      )
      .then(() => loadBooks())
      .catch(() =>
        setMessage({ text: "Could not borrow the book. Is Django running?", ok: false })
      );
  }

  if (loading) return <p className="status">Loading books...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="page">
      <header>
        <h1>Ouidah Reads</h1>
        <p>Our community library</p>
      </header>

      {message && (
        <p className={message.ok ? "message success" : "message error"}>
          {message.text}
        </p>
      )}

      {books.length === 0 ? (
        <p className="status">There are no books in the library yet.</p>
      ) : (
        <div className="grid">
          {books.map((b) => (
            <div className="card" key={b.id}>
              <h2>{b.title}</h2>
              <p className="author">{b.author}</p>
              {b.available ? (
                <>
                  <span className="badge available">Available</span>
                  <button onClick={() => borrowBook(b.id)}>Borrow</button>
                </>
              ) : (
                <span className="badge loan">On loan</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
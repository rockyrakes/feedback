import { useState } from 'react'
function App() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");
  const [rating,setRating] = useState(5);
  const[comments,setComments] = useState("");
  const [commentsError, setCommentsError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    if (comments.length < 20) {
      setCommentsError("Comments must be at least 20 characters.");
      valid = false;
    } else {
      setCommentsError("");
    }
    if (!valid) return;
    console.log({name, email, message, rating, comments});
    alert('Feedback submitted — check the console for form values');
  };

  return (
    <div className="App">
      <h1>Feedback Form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <br />
        <label>
          Email:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <br />
        <label>
          Message:
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
        </label>
        <br />
        <label>
          Rating:
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>

            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>
        </label>
        <br />
        <label>
          Additional Comments:
          <textarea value={comments} onChange={(e) => setComments(e.target.value)} />
        </label>
        {commentsError && (

          <div style={{ color: 'white', marginTop: '2px' }}>{commentsError}</div>
        )}
        <br />
        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}
export default App;





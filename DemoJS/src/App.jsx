import "./App.css";
import { useState } from "react";
// Di chuyển thời gian vào trong hoặc giữ nguyên tùy nhu cầu, ở đây mình sửa lỗi crash trước
let today = new Date().toLocaleDateString();
let timeNow = new Date().toLocaleTimeString();

const person = {
  firstName: "Nguyễn",
  lastName: "Hoang Tu",
  age: 25,
  fullName: function () {
    return this.firstName + " " + this.lastName;
  }
};

function Header() {
  const name = "TuHoang";
  const isLoggedIn = true;
  const items = ["Item 1", "Item 2", "Item 3"];
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <>
      <h1 style={{ color: "red", fontSize: "40px" }}>My React App</h1>
      <p>Welcome to my React application!</p>
      <p>Created by {name}</p>
      <p>Today is {today}</p>
      <p>Time is {timeNow}</p>
      <h2>{2 + 3}</h2>
      <p>{isLoggedIn ? "Welcome back" : "Please log in"}</p>

      {items.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      <div>
        <p>Person's full name: {person.fullName()}</p>
        <p>Person's age: {person.age}</p>
        <p></p>
        <img className="avatar" src="src/assets/f2bc6c764b923bbad2d4197149db20a4.avif" alt="Person's avatar" />
      </div>


      <button onClick={() => setIsFollowing(!isFollowing)}>
        {isFollowing ? "Following" : "Follow Me"}
      </button>
    </>
  );
}
function Count() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>  
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>    
  );}
function App() {
  return (
    <>
      <Header />
      <Count />
    </>
  );
}

export default App;
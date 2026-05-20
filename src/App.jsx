import { useState } from "react";

function App() {
  const name = "nghia";
  const isLogin = false;
  let date = new Date().toLocaleDateString();
  const [follow, setFollow] = useState("Follow me");
  function handleFollow (){
    setFollow(!follow);
  }
  const [count, setCount] = useState(0);
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 2000,
      stock: true
    },
    {
      id: 2,
      name: "Mouse",
      price: 20,
      stock: false
    }
  ];
const students = [
  { id: 1, name: "Nguyen Van A", age: 20, score: 8.5 },
  { id: 2, name: "Tran Thi B", age: 19, score: 6.7 },
  { id: 3, name: "Le Van C", age: 21, score: 4.9 },
  { id: 4, name: "Pham Thi D", age: 20, score: 9.2 },
];
function getResult(score) {
  if (score >= 8) return "Giỏi";
  if (score >= 5) return "Khá";
  return "Trung Bình";
}

  return (<>
    <div>App</div>
    <p> {name} hoc fpt</p>
    <p>{isLogin ? "heloo" : "cut" }</p>
    <p>lich trinh ngay {date}</p>
   
      {products.map((product) => (
        <table border="1" key={product.id}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{product.name}</td>
              <td>${product.price}</td>
              <td>{product.stock ? "Còn hàng" : "Hết hàng"}</td>
            </tr>
          </tbody>
        </table>
      ))}
   
    <button className="btn" onClick={handleFollow}>
      {follow ? "Following" : "Follow me"}
    </button>
    <p>{count}</p>
    <button className="btn" onClick={() =>setCount(count+1) }>+</button>
    <button className="btn" onClick={() =>setCount(count-1) }>-</button>
    <button className="btn" onClick={() =>setCount(0) }>reset</button>
    <table border="1">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Age</th>
          <th>Score</th>
          <th>Result</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.age}</td>
            <td>{student.score}</td>
            <td>{getResult(student.score)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>)
}
export default App;

import { useEffect, useState } from "react";
import "./App.css";
import Counter from "./Counter";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);
  const [text, setText] = useState(true);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => res.json())
  //     .then((data) => setUsers(data));
  // }, []);

  // data fetching by async and await
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); // start loading
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // stop loading
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <p className="text-blue-500">
        <span className="loading loading-ring loading-xs"></span>
        <span className="loading loading-ring loading-sm"></span>
        <span className="loading loading-ring loading-md"></span>
        <span className="loading loading-ring loading-lg"></span>
        <span className="loading loading-ring loading-xl"></span>
      </p>
    );
  }

  if (error) {
    return <p className="text-red-500 text-3xl">Error: {error}</p>;
  }

  const handleIncrease = () => {
    const newCount = count + 1;
    setCount(newCount);
  };
  const handleDecrease = () => {
    const newCount = count - 1;
    setCount(newCount);
  };
  const handleReset = () => {
    setCount(0);
  };

  return (
    <>
      <h2 className="text-2xl text-green-700 text-center font-extrabold my-10">
        React Core Concepts(Tasks)
      </h2>

      {/* task 1 */}
      {/* <Counter></Counter> */}
      <div className="border rounded mx-50 text-center py-5 bg-gray-200">
        <h3 className="text-xl text-purple-500 font-bold">
          Task 1: State and Event Handling
        </h3>
        <h3 className="font-bold text-black pt-3">
          Build a simple counter app with the folling features:
        </h3>
        <ol>
          <li>1. A button that increases the count by 1 when clicked.</li>
          <li>2. A button that decreases the count by 1 when clicked.</li>
          <li>3. A button that resets the counter to zero.</li>
          <li>4. Display the counter dynamically on the screen</li>
        </ol>
        <hr />
        <br />
        <h3 className="text-xl text-purple-500 font-bold text-center ">
          Task 1: Solution
        </h3>
        <h3 className="text-xl text-purple-500 font-bold text-center py-3">
          Count: {count}
        </h3>
        <div className="text-center">
          <button
            className="btn btn-outline btn-success"
            onClick={() => handleIncrease(count)}
          >
            Increase
          </button>
          <button
            className="btn btn-outline btn-warning"
            onClick={() => {
              handleDecrease(count);
            }}
          >
            Decrease
          </button>
          <button
            className="btn btn-outline btn-info"
            onClick={() => {
              handleReset(count);
            }}
          >
            Reset
          </button>
        </div>
      </div>
      {/* task 2 */}
      <div className="border rounded mx-50 text-center py-5 my-10 bg-gray-200">
        <h3 className="text-xl text-purple-500 font-bold">
          Task 2: usestate and Conditional Rendering
        </h3>
        <h3 className="font-bold text-black pt-3">
          Create a "Show/Hide Text" app:
        </h3>
        <ol>
          <li>1. Use useState to manage the visibility of a text message.</li>
          <li>2. A button should toggle between "Show" and "Hide" text.</li>
          <li>
            3. When the text visible, it should say: "Hello, React Learner!".
          </li>
          <li>4. When hidden, nothing should be displayed.</li>
        </ol>
        <hr />
        <br />
        <h3 className="text-xl text-purple-500 font-bold text-center">
          Task 2: Solution
        </h3>
        <h2 className="text-center text-xl">
          {text ? "Hello, React Learner!" : ""}
        </h2>
        <button
          className="btn btn-outline btn-primary"
          onClick={() => setText(!text)}
        >
          {text ? "Show" : "Hide"}
        </button>
      </div>
      {/* task 3 */}
      <div className="border rounded mx-50 text-center py-5 bg-gray-200">
        <h3 className="text-xl text-purple-500 font-bold">
          Task 3: API Data Fetching with useEffect
        </h3>
        <h3 className="font-bold text-black pt-3">
          Create a user list application:
        </h3>
        <ol>
          <li>1. Fetch and display data from the JSONPlaceholder API.</li>
          <li>2. Display user 'name', 'company name' and 'city' in a list.</li>
          <li>3. Show a loading state while fetching data.</li>
          <li>4. Show an error message if the API request fails.</li>
        </ol>
        <br />
        <hr />
        <br />
        <h3 className="text-xl text-purple-500 font-bold text-center">
          Task 3: Solution
        </h3>
        <div>
          <h2 className="text-center text-xl">Total Users: {data.length}</h2>
          {data.map((user) => (
            <ul
              key={user.id}
              className="list bg-base-100 rounded-box shadow-md"
            >
              <div className="flex justify-center gap-10 border mb-5 py-5">
                <li>
                  <p className="font-bold">User Name</p>
                  {user.name}
                </li>
                <li>
                  <p className="font-bold"> Company Name </p>
                  {user.company.name}
                </li>
                <li>
                  <p className="font-bold"> City Name </p>

                  {user.address.city}
                </li>
              </div>
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;

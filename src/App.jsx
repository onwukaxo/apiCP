import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [UserList, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">User Directory</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {UserList.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {item.name}
            </h2>
            <p className="text-gray-600">
              <span className="font-medium">Email:</span> {item.email}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Phone:</span> {item.phone}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Website:</span>{" "}
              <a
                href={`http://${item.website}`}
                className="text-blue-500 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                {item.website}
              </a>
            </p>
            <div className="mt-4">
              <h3 className="font-semibold text-gray-700">Company</h3>
              <p className="text-gray-600">{item.company.name}</p>
              <p className="text-gray-500 italic">{item.company.catchPhrase}</p>
              <p className="text-gray-500 text-sm">{item.company.bs}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

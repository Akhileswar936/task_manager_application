import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);


  useEffect(() => {
    axios
      .get("http://localhost:3014/users")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []); 

  const deletedata = (id) => {
    axios
      .delete(`http://localhost:3014/users/${id}`)
      .then(() => {
        setData((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <section className="bg-blue-500 w-full min-h-screen flex justify-center items-start p-4">
      <div className="bg-white/90 w-full  p-4 sm:p-6 rounded shadow-lg">
        
    
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <h1 className="font-semibold text-lg sm:text-xl">
            Employee Management Application
          </h1>
          <Link
            to="/create"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Create +
          </Link>
        </div>

        
        <div className="overflow-x-auto">
          <table className="w-full border  text-sm sm:text-base">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-3 py-2">ID</th>
                <th className="border px-3 py-2">Name</th>
                <th className="border px-3 py-2">Email</th>
                <th className="border px-3 py-2 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((ele) => (
                <tr key={ele.id}>
                  <td className="border px-3 py-2 text-center">
                    {ele.id}
                  </td>
                  <td className="border px-3 py-2 text-center">
                    {ele.name}
                  </td>
                  <td className="border px-3 py-2 text-center">
                    {ele.email}
                  </td>
                  <td className="border px-3 py-2">
                    <div className="flex flex-wrap justify-center gap-2">
                      <Link to={`/view/${ele.id}`}>
                        <button className="bg-blue-500 text-white px-3 py-1 rounded">
                          View
                        </button>
                      </Link>
                      <Link to={`/update/${ele.id}`}>
                        <button className="bg-green-500 text-white px-3 py-1 rounded">
                          Update
                        </button>
                      </Link>
                      <button
                        className="bg-red-600 text-white px-3 py-1 rounded"
                        onClick={() => deletedata(ele.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};

export default Home;

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const View = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:3014/users/${id}`)
      .then((res) => {
        setData(res.data[0]);
      })
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <section className="bg-blue-500  w-full min-h-screen  p-4 flex  flex-col justfiy-center items-center gpa-2">
      <div className="bg-white/90 w-full max-w-md p-6 rounded-lg shadow-lg">
        <h1 className="text-xl sm:text-2xl font-semibold text-center mb-4">
          User Details
        </h1>

        <div className="space-y-2 text-sm sm:text-base">
          <p>
            <span className="font-medium">ID:</span> {data.id}
          </p>
          <p>
            <span className="font-medium">Name:</span> {data.name}
          </p>
          <p>
            <span className="font-medium">Email:</span> {data.email}
          </p>
        </div>
      </div>
    </section>
  );
};

export default View;

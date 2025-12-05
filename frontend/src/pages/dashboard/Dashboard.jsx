import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../../components/Loading';
import getBaseUrl from '../../utils/baseURL';
import { MdIncompleteCircle } from 'react-icons/md';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${getBaseUrl()}/api/admin`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });

        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <>
      {/* ---- TOP 4 CARDS ---- */}
      <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Products */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-purple-600 bg-purple-100 rounded-full mr-6">
            📚
          </div>
          <div>
            <span className="block text-2xl font-bold">{data?.totalBooks}</span>
            <span className="block text-gray-500">Products</span>
          </div>
        </div>

        {/* Total Sales */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-green-600 bg-green-100 rounded-full mr-6">
            💰
          </div>
          <div>
            <span className="block text-2xl font-bold">₹{data?.totalSales}</span>
            <span className="block text-gray-500">Total Sales</span>
          </div>
        </div>

        {/* Trending Books */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-red-600 bg-red-100 rounded-full mr-6">
            🔥
          </div>
          <div>
            <span className="inline-block text-2xl font-bold">{data?.trendingBooks}</span>
            <span className="block text-gray-500">Trending Books This Month</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-blue-600 bg-blue-100 rounded-full mr-6">
            <MdIncompleteCircle className="size-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold">{data?.totalOrders}</span>
            <span className="block text-gray-500">Total Orders</span>
          </div>
        </div>
      </section>

      {/* ---- NEXT ROW SIMPLE CARDS ---- */}
      <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        {/* Orders Left */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-yellow-600 bg-yellow-100 rounded-full mr-6">
            📦
          </div>
          <div>
            <span className="block text-2xl font-bold">02</span>
            <span className="block text-gray-500">Orders Left</span>
          </div>
        </div>

        {/* Website Visits */}
        <div className="flex items-center p-8 bg-white shadow rounded-lg">
          <div className="inline-flex items-center justify-center h-16 w-16 text-teal-600 bg-teal-100 rounded-full mr-6">
            👀
          </div>
          <div>
            <span className="block text-2xl font-bold">139</span>
            <span className="block text-gray-500">Website visits (last day)</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Dashboard;

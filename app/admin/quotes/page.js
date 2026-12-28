'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQuotes = async () => {
    try {
      const response = await axios.get('/api/admin/quotes');

      if (response.data.success) {
        setQuotes(response.data.data);
      }
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to load quotes'
      );
    } finally {
      setLoading(false);
    }
  };

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post('/api/admin/logout');

      router.replace('/admin/login');
      router.refresh();

    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <div className="container-fluid py-5">
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Quote Requests</h2>

          <button
            className="btn btn-primary"
            onClick={fetchQuotes}
          >
            Refresh
          </button>
          <button
      className="btn btn-danger"
      onClick={handleLogout}
    >
      Logout
    </button>
        </div>

        {loading && <p>Loading quote requests...</p>}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {!loading && !error && (
          <div className="table-responsive bg-white shadow-sm rounded">
            <table className="table table-bordered table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Service</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {quotes.length > 0 ? (
                  quotes.map((quote, index) => (
                    <tr key={quote.id}>
                      <td>{index + 1}</td>
                      <td>{quote.name}</td>
                      <td>{quote.email}</td>
                      <td>{quote.mobile}</td>
                      <td>{quote.service}</td>
                      <td>{quote.message}</td>
                      <td>
                        {new Date(quote.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No quote requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
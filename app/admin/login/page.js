'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {

  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      const response = await axios.post('/api/admin/login', {
        email,
        password
      });

      if (response.data.success) {
        router.push('/admin/quotes');
      }

    } catch (error) {

      setError(
        error.response?.data?.message || 'Login failed'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">

            <div className="bg-light rounded p-5 shadow-sm">

              <div className="text-center mb-4">
                <h2 className="fw-bold">GrowMark Admin</h2>
                <p className="text-muted">Sign in to continue</p>
              </div>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin}>

                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="email">Email Address</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <label htmlFor="password">Password</label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-3"
                  disabled={loading}
                >
                  {loading ? 'Signing in...' : 'Login'}
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
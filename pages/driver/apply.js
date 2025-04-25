// pages/driver/apply.js

import { useEffect, useState } from 'react';
import { useRouter }           from 'next/router';

export default function DriverApply() {
  const [sponsors, setSponsors] = useState([]);
  const [form, setForm]         = useState({ sponsorId: '', name: '' });
  const router                  = useRouter();

  useEffect(() => {
    fetch('/api/sponsors')
      .then((r) => r.json())
      .then(setSponsors);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    const user_id = sess.user_id;
    if (!user_id) {
      alert('Please log in first');
      return router.push('/login');
    }

    const res = await fetch('/api/driver-applications', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({
        user_id,
        sponsorId: parseInt(form.sponsorId, 10),
        info: { name: form.name }    // no license any more
      }),
    });

    if (res.ok) router.push('/driver/apply-success');
    else alert('Error submitting');
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl mb-4">Apply as Driver</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label>
          Choose Sponsor
          <select
            required
            value={form.sponsorId}
            onChange={e => setForm({ ...form, sponsorId: e.target.value })}
            className="block w-full mt-1 p-2 border rounded"
          >
            <option value="">-- Select --</option>
            {sponsors.map(s => (
              <option key={s.sponsor_id} value={s.sponsor_id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Full Name
          <input
            required
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="block w-full mt-1 p-2 border rounded"
          />
        </label>

        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Submit Application
        </button>
      </form>
    </div>
  );
}


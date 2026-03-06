'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchForm() {
  const router = useRouter();
  const [rollNumber, setRollNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const roll = rollNumber.trim();

    if (!roll) {
      setError('Please enter your roll number.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/students/${encodeURIComponent(roll)}`, {
        method: 'GET',
        cache: 'no-store'
      });

      if (!response.ok) {
        throw new Error('Lookup failed');
      }

      const data = (await response.json()) as { found: boolean };

      if (!data.found) {
        setError('Roll number not found. Please check and try again.');
        return;
      }

      localStorage.setItem('examPortalRoll', roll);
      router.push(`/candidate/${roll}`);
    } catch {
      setError('Unable to verify right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="rollNumber" className="mb-2 block text-sm font-medium text-portal-text">
          Roll Number
        </label>
        <input
          id="rollNumber"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={rollNumber}
          onChange={(event) => setRollNumber(event.target.value)}
          placeholder="Enter your roll number"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base shadow-sm transition focus:border-portal-primary focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-portal-primary px-4 py-3 text-base font-semibold text-white transition hover:bg-portal-accent disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Checking...' : 'Access Dashboard'}
      </button>

      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
    </form>
  );
}

'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function AddProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', description: '', price: '' });

  useEffect(() => {
    if (status !== 'loading' && !session) router.push('/login');
  }, [status, session, router]);

  const handleSubmit = async e => {
    e.preventDefault();
    await fetch('/api/products', {
      method: 'POST',
      body: JSON.stringify(form)
    });
    router.push('/products');
  };

  if (!session) return <p>Redirecting...</p>;

  return (
    <div>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={form.name} 
          onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="text" placeholder="Description" value={form.description} 
          onChange={e => setForm({ ...form, description: e.target.value })} required />
        <input type="number" placeholder="Price" value={form.price} 
          onChange={e => setForm({ ...form, price: e.target.value })} required />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

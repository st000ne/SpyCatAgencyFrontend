"use client";

import { useEffect, useState } from "react";
import {
  fetchCats,
  createCat,
  updateCatSalary,
  deleteCat,
  Cat,
} from "../lib/api";

export default function Page() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [error, setError] = useState<string>("");

  const [form, setForm] = useState({
    name: "",
    years_of_experience: "",
    breed: "",
    salary: "",
  });

  async function loadCats() {
    try {
      setCats(await fetchCats());
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    loadCats();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await createCat({
        name: form.name,
        years_of_experience: Number(form.years_of_experience),
        breed: form.breed,
        salary: Number(form.salary),
      });
      setForm({ name: "", years_of_experience: "", breed: "", salary: "" });
      loadCats();
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function handleSalaryChange(id: number, value: string) {
    try {
      await updateCatSalary(id, Number(value));
      loadCats();
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this cat?")) return;
    try {
      await deleteCat(id);
      loadCats();
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <main style={{ padding: 40, maxWidth: 800, margin: "auto" }}>
      <h1>🐱 Spy Cats Management</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleCreate} style={{ marginBottom: 30 }}>
        <h2>Add new cat</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Experience"
          value={form.years_of_experience}
          onChange={e =>
            setForm({ ...form, years_of_experience: e.target.value })
          }
        />

        <input
          placeholder="Breed"
          value={form.breed}
          onChange={e => setForm({ ...form, breed: e.target.value })}
        />

        <input
          placeholder="Salary"
          value={form.salary}
          onChange={e => setForm({ ...form, salary: e.target.value })}
        />

        <button type="submit">Create</button>
      </form>

      <h2>All cats</h2>
      <ul>
        {cats.map(cat => (
          <li key={cat.id} style={{ marginBottom: 10 }}>
            <b>{cat.name}</b> ({cat.breed}) — $
            <input
              defaultValue={cat.salary}
              style={{ width: 80, marginLeft: 5 }}
              onBlur={e =>
                handleSalaryChange(cat.id, e.target.value)
              }
            />
            <button
              onClick={() => handleDelete(cat.id)}
              style={{ marginLeft: 10 }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

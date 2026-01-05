const API_BASE = "http://localhost:8000";

export interface Cat {
  id: number;
  name: string;
  years_of_experience: number;
  breed: string;
  salary: number;
}

export async function fetchCats(): Promise<Cat[]> {
  const res = await fetch(`${API_BASE}/cats`);
  if (!res.ok) throw new Error("Failed to load cats");
  return res.json();
}

export async function createCat(cat: Omit<Cat, "id">): Promise<Cat> {
  const res = await fetch(`${API_BASE}/cats/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cat),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to create cat");
  }

  return res.json();
}

export async function updateCatSalary(
  id: number,
  salary: number
): Promise<Cat> {
  const res = await fetch(`${API_BASE}/cats/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ salary }),
  });

  if (!res.ok) throw new Error("Failed to update salary");
  return res.json();
}

export async function deleteCat(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/cats/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to delete cat");
  }
}

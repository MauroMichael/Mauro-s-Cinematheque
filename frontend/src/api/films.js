// src/api/films.js

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function getAllFilms(filters = {}) {
  const params = new URLSearchParams();

  if (filters.name) params.set('name', filters.name);
  if (filters.sector) params.set('sector', filters.sector);
  if (filters.code) params.set('code', filters.code);
  if (filters.format) params.set('format', filters.format);
  if (filters.length) params.set('length', filters.length);
  if (filters.genre) params.set('genre', filters.genre);
  if (filters.year) params.set('year', filters.year);
  if (filters.country) params.set('country', filters.country);

  const queryString = params.toString();

  const url = queryString ? `${API_URL}/films/find/all?${queryString}` : `${API_URL}/films/find/all`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch films");
  }

  const data = await response.json();

  return data;
}

export async function getFilmById(id) {
  const response = await fetch(`${API_URL}/films/${id}/id`);

  if (!response.ok) {
    throw new Error("Failed to fetch film by ID");
  }

  const data = await response.json();

  return data;
}

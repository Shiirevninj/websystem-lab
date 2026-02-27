import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";


const ALL_URL = "https://restcountries.com/v3.1/all?fields=name,cca3,flags,population";
const SEARCH_BY_NAME = (name) => `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=name,cca3,flags,population`;

export default function CountryList() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const perPage = 10;

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await fetch(ALL_URL);
      if (!res.ok) throw new Error("Fetch failed");
      const data = await res.json();
      data.sort((a, b) => a.name.common.localeCompare(b.name.common));
      setCountries(data);
      setPage(1);
    } catch (err) {
      console.error(err);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }

async function handleSearch(e) {
  e.preventDefault();

  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    fetchAll(); 
    return;
  }
  setLoading(true);
  try {
    const res = await fetch(SEARCH_BY_NAME(trimmedQuery));
    if (!res.ok) {
      setCountries([]);
    } else {
      const data = await res.json();
      const filtered = data.filter(
        c => c.name.common[0].toLowerCase() === trimmedQuery[0].toLowerCase()
      );
      filtered.sort((a, b) => a.name.common.localeCompare(b.name.common));
      setCountries(filtered);
    }
    setPage(1); 
  } catch (err) {
    console.error(err);
    setCountries([]);
  } finally {
    setLoading(false);
  }
}


  const totalPages = Math.max(1, Math.ceil(countries.length / perPage));
  const startIdx = (page - 1) * perPage;
  const visible = countries.slice(startIdx, startIdx + perPage);

  return (
    <div>
      <form onSubmit={handleSearch} style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Улсын нэрээр хайх (англи)"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>Хайх</button>
        <button type="button" onClick={() => { setQuery(""); fetchAll(); }} style={{ padding: "8px 12px" }}>
          Бүгдийг шинэчлэх
        </button>
      </form>

      {loading ? <p>Татаж байна...</p> :
        <>
          <p>Нийт: {countries.length} улс</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {visible.map((c) => (
            <li key={c.cca3} style={{ padding: 8, borderBottom: "1px solid #ddd", display: "flex", alignItems: "center", gap: 12 }}>
                {c.flags?.png && <img src={c.flags.png} alt={`${c.name.common} flag`} width="40" style={{ borderRadius: 4 }} />}
                  <div style={{ flex: 1 }}>
                    <Link to={`/country/${c.cca3}`} style={{ fontSize: 16, textDecoration: "none" }}>{c.name.common}</Link>
                    <div style={{ fontSize: 12, color: "#666" }}>
                      Хүн ам: {c.population?.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ color: "#666" }}>{c.cca3}</div>
                </li>
            ))}
          </ul>
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      }
    </div>
  );
}

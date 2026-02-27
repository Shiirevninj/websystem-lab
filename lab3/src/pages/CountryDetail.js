import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const DETAIL_URL = (code) => `https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}`;

export default function CountryDetail() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!code) return;
    fetchDetail();
  }, [code]);

  async function fetchDetail() {
    setLoading(true);
    try {
      const res = await fetch(DETAIL_URL(code));
      if (!res.ok) throw new Error("Country not found");
      const data = await res.json();
      setCountry(data[0]);
    } catch (err) {
      console.error(err);
      setCountry(null);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p>Татаж байна...</p>;
  if (!country) return <div>
    <p>Улс олдсонгүй.</p>
    <Link to="/">Жагсаалт руу буцах</Link>
  </div>;

  const fields = {
    "Улсын нэр(common)": country.name?.common,
    "Улсын албан ёсны нэр (official)": country.name?.official,
    "Улсын Нийслэл": country.capital ? country.capital.join(", ") : "—",
    "Улсын бүс нутаг": country.region || "—",
    "Улсын нарийвчилсан бүсийн нэр.": country.subregion || "—",
    "Улсын нийт хүн амын тоо.": country.population?.toLocaleString() || "—",
    "Улсын газар нутгийн хэмжээ (km²)": country.area?.toLocaleString() || "—",
    "Улсын албан ёсны хэл": country.languages ? Object.values(country.languages).join(", ") : "—",
    "Улсын валютын нэр болон тэмдэгт": country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || ""})`).join(", ") : "—",
    "Улсын цагийн бүс": country.timezones ? country.timezones.join(", ") : "—"
  };

  const latlng = country.latlng && country.latlng.length >= 2 ? country.latlng : null;
  const mapsLink = country.name?.common 
    ? `https://www.google.com/maps/place/${encodeURIComponent(country.name.common)}` 
    : null;

  return (
    <div>
      <Link to="/">← Жагсаалт руу буцах</Link>
    <h2 style={{ marginTop: 12 }}>{country.name?.common}</h2>
{country.flags?.png && <img src={country.flags.png} alt="flag" width="160" style={{ borderRadius: 6 }} />}

      <table style={{ marginTop: 12, borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          {Object.entries(fields).map(([k, v]) => (
            <tr key={k} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: 8, width: 200, fontWeight: 600 }}>{k}</td>
              <td style={{ padding: 8 }}>{v}</td>
            </tr>
          ))}

            <tr style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: 8, fontWeight: 600 }}>Хил залгаа улс</td>
              <td style={{ padding: 8 }}>
              {country.borders ? country.borders.join(", ") : "—"}
              </td>
            </tr>

            <tr>
              <td style={{ padding: 8, fontWeight: 600 }}>Coordinates</td>
              <td style={{ padding: 8 }}>
                {latlng ? `${latlng[0]}, ${latlng[1]} ` : "—"}
                {mapsLink && (
                  <button
                    onClick={() => window.open(mapsLink, "_blank", "noopener")}
                    style={{ marginLeft: 8, padding: "6px 10px" }}
                    >
                    Google Maps дээр үзэх
                  </button>
                )}
              </td>
            </tr>
        </tbody>
      </table>
    </div>
  );
}

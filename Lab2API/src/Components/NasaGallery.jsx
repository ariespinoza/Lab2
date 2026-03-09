import { useMemo, useState } from "react";
import { useFetch } from "../Hooks/useFetch";
import "../styles/index.css";

const buildUrl = ({ q, page, pageSize }) => {
  const params = new URLSearchParams({
    q: q.trim() || "galaxy",
    media_type: "image",
    page: String(page),
    page_size: String(pageSize),
  });

  return `https://images-api.nasa.gov/search?${params.toString()}`;
};

export const NasaGallery = () => {
  const [query, setQuery] = useState("galaxy");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const url = useMemo(
    () => buildUrl({ q: query, page, pageSize }),
    [query, page, pageSize]
  );

  const { data, isLoading, hasError } = useFetch(url);

  const items = data?.collection?.items ?? [];

  const cards = items
    .map((it) => {
      const d = it?.data?.[0];
      const l = it?.links?.[0];

      return {
        nasaId: d?.nasa_id ?? "N/A",
        title: d?.title ?? "Sin título",
        date: d?.date_created
          ? new Date(d.date_created).toISOString().slice(0, 10)
          : "Sin fecha",
        description: d?.description ?? "Sin descripción",
        thumb: l?.href ?? null,
      };
    })
    .filter((c) => c.thumb);

  const onSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const onPrev = () => setPage((p) => Math.max(1, p - 1));
  const onNext = () => setPage((p) => p + 1);

  return (
    <div className="nasaPage">
      <header className="nasaHero">
        <h1>NASA Image Search</h1>
        <p>Lab 2: useState + useFetch (Con IA) </p>
      </header>

      <form className="nasaBar" onSubmit={onSubmit}>
        <div className="nasaInputWrap">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca: galaxy, mars, nebula, moon..."
          />
          <button className="nasaBtn" type="submit">
            Buscar
          </button>
        </div>

        <div className="nasaFilters">
          <label>
            resultados
            <select
              value={pageSize}
              onChange={(e) => {
                setPage(1);
                setPageSize(Number(e.target.value));
              }}
            >
              <option value={8}>8</option>
              <option value={12}>12</option>
              <option value={16}>16</option>
              <option value={24}>24</option>
            </select>
          </label>

          <div className="nasaPager">
            <button
              className="nasaBtn ghost"
              type="button"
              onClick={onPrev}
              disabled={page <= 1 || isLoading}
            >
              Anterior
            </button>

            <span className="nasaPageTag">página {page}</span>

            <button
              className="nasaBtn ghost"
              type="button"
              onClick={onNext}
              disabled={isLoading}
            >
              Siguiente
            </button>
          </div>
        </div>
      </form>

      {isLoading && (
        <div className="nasaLoader">
          <div className="spinner" />
          <p>Cargando imágenes...</p>
        </div>
      )}

      {!isLoading && hasError && (
        <div className="nasaError">
          <p>Hubo un error consultando la API.</p>
          <p>Detalle: {hasError}</p>
        </div>
      )}

      {!isLoading && !hasError && (
        <>
          <section className="nasaGrid">
            {cards.map((c) => (
              <article key={`${c.nasaId}-${c.thumb}`} className="nasaCard">
                <div className="nasaMedia">
                  <img src={c.thumb} alt={c.title} loading="lazy" />
                  <span className="nasaChip">{c.date}</span>
                </div>

                <div className="nasaBody">
                  <h3 title={c.title}>{c.title}</h3>
                  <p className="nasaDesc">{c.description}</p>
                  <p className="nasaId">id: {c.nasaId}</p>
                </div>
              </article>
            ))}
          </section>

          {cards.length === 0 && (
            <div className="nasaEmpty">
              <p>No se encontraron resultados con imagen. Prueba otra búsqueda.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
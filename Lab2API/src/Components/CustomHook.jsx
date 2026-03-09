import { useFetch } from "../Hooks/useFetch";
import { useCounter } from "../Hooks/useCounter";
import { Loading } from "./Loading";
import { Card } from "./Card";
import "../styles/CustomHook.css";

export const CustomHook = () => {
    
    const { counter, decrement, increment } = useCounter(0);

    const { data, hasError, isLoading } = useFetch(
      "https://images-api.nasa.gov/search?q=galaxy&media_type=image"
    );

    const items = data?.collection?.items ?? [];

    const results = items
    .map((item) => ({
      title: item?.data?.[0]?.title ?? "Sin título",
      date: item?.data?.[0]?.date_created?.slice(0, 10) ?? "Sin fecha",
      description: item?.data?.[0]?.description ?? "Sin descripción",
      image: item?.links?.[0]?.href ?? "",
    }))
    .filter((item) => item.image);

    const current = results[counter];

     return (
    <div className="container">
      <h1>NASA Gallery</h1>
      <hr />

      {isLoading && <Loading />}

      {hasError && <p>Error: {hasError}</p>}

      {!isLoading && !hasError && current && (
        <>
          <h2>{current.title}</h2>

          <Card
            image={current.image}
            title={current.title}
            date={current.date}
            description={current.description}
          />

          <div className="buttons">
            <button onClick={() => decrement()} disabled={counter <= 0}>
              Anterior
            </button>

            <button
              onClick={() => increment()}
              disabled={counter >= results.length - 1}
            >
              Siguiente
            </button>
          </div>
        </>
      )}

      {!isLoading && !hasError && !current && (
        <p>No hay resultados para mostrar.</p>
      )}
    </div>
  );
};
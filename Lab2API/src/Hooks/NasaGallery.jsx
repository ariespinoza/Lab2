import { useState } from "react";
import { useFetch } from "../Components/useFetch.js";
import { useCounter } from "../Components/useCounter.js";
import { Loading } from "../Loading.jsx";
import { Card } from "../Card.jsx";

export const CustomHook = () => {

  const [query, setQuery] = useState("galaxy");

  const { counter, increment, decrement, reset } = useCounter(0);

  const { data, isLoading, hasError } = useFetch(
    `https://images-api.nasa.gov/search?q=${query}&media_type=image`
  );

  const items = data?.collection?.items ?? [];

  const results = items
    .map((item) => ({
      title: item.data[0]?.title,
      date: item.data[0]?.date_created?.slice(0,10),
      description: item.data[0]?.description,
      image: item.links?.[0]?.href
    }))
    .filter((item) => item.image);

  const current = results[counter];

  const handleSearch = (e) => {
    e.preventDefault();
    reset();
  };

  return (
    <>
      <h1>Información API NASA</h1>
      <hr />

      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      {isLoading
        ? <Loading />
        : current && (
            <Card
              title={current.title}
              date={current.date}
              image={current.image}
              description={current.description}
            />
          )
      }

      <br />

      <button onClick={() => decrement()} disabled={counter <= 0}>
        Anterior
      </button>

      <button
        onClick={() => increment()}
        disabled={counter >= results.length - 1}
      >
        Siguiente
      </button>

    </>
  );
};
import { useState } from "react";
import { EMPTY_QUERY_MESSAGE, SUGGESTED_QUERIES } from "../../utils/constants";
import "./SearchForm.css";

function SearchForm({ initialQuery, onSearch }) {
  const [keyword, setKeyword] = useState(initialQuery);
  const [error, setError] = useState("");

  function submitKeyword(value) {
    const trimmedValue = value.trim();
    if (!trimmedValue) {
      setError(EMPTY_QUERY_MESSAGE);
      return;
    }
    setError("");
    onSearch(trimmedValue);
  }

  function handleSubmit(evt) {
    evt.preventDefault();
    submitKeyword(keyword);
  }

  function handleChange(evt) {
    setKeyword(evt.target.value);
    if (error) setError("");
  }

  function handleSuggestionClick(suggestion) {
    setKeyword(suggestion);
    submitKeyword(suggestion);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="search-form__field">
        <input
          className={`search-form__input${error ? " search-form__input_type_error" : ""}`}
          type="text"
          name="keyword"
          placeholder="Busca un artista, tema o lugar"
          aria-label="Palabra clave"
          value={keyword}
          onChange={handleChange}
          required
        />
        <button className="search-form__button" type="submit">
          Buscar
        </button>
      </div>
      <span className="search-form__error" role="alert">
        {error}
      </span>
      <ul className="search-form__suggestions" aria-label="Búsquedas sugeridas">
        {SUGGESTED_QUERIES.map((suggestion) => (
          <li key={suggestion}>
            <button
              className="search-form__suggestion"
              type="button"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </form>
  );
}

export default SearchForm;

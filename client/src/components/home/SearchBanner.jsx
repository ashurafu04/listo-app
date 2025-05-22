import styles from './SearchBanner.module.css';

function SearchBanner() {
  const categories = ['All Categories', 'Computer Equipment', 'Vehicles', 'Real Estate', 'Land'];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Find Everything You Need, All in One Place
      </h1>
      <p className={styles.subtitle}>
        Browse thousands of listings or post your own ad for free
      </p>

      <div className={styles.searchBox}>
        <div className={styles.searchFields}>
          <input
            type="text"
            placeholder="What are you looking for?"
            className={styles.inputText}
          />
          <select className={styles.select}>
            <option>All Locations</option>
          </select>
          <button className={styles.buttonSearch}>
            Search
          </button>
        </div>
        <div className={styles.categories}>
          {categories.map((item) => (
            <button key={item} className={styles.categoryButton}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBanner;





/*import './SearchBanner.css';

function SearchBanner() {
  const categories = ['All Categories', 'Computer Equipment', 'Vehicles', 'Real Estate', 'Land'];

  return (
    <div className="container">
      <h1 className="title">
        Find Everything You Need, All in One Place
      </h1>
      <p className="subtitle">
        Browse thousands of listings or post your own ad for free
      </p>

      <div className="search-box">
        <div className="search-fields">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="input-text"
            />
            <select className="select">
              <option>All Locations</option>
            </select>
            <button className="button-search">
              Search
            </button>
        </div>
        <div className="categories">
          {categories.map((item) => (
            <button key={item} className="category-button">
              {item}
            </button>
            ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBanner;*/
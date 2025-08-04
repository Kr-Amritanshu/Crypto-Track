import React, { useContext, useEffect, useState } from 'react';
import './Home.css';
import { CoinContext } from '../../context/CoinContext';
import{Link} from 'react-router-dom'

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const inputHandler = (event) => {
    const value = event.target.value;
    setInput(value);

    if (value === '') {
      setSuggestions([]);
      setDisplayCoin(allCoin);
    } else {
      const filtered = allCoin.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 10)); // limit suggestions
    }
  };

  const searchHandler = (event) => {
    event.preventDefault();
    const filteredCoins = allCoin.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );
    setDisplayCoin(filteredCoins);
    setSuggestions([]); // close suggestions
  };

  const suggestionClickHandler = (coinName) => {
    setInput(coinName);
    const filteredCoins = allCoin.filter(
      (item) => item.name.toLowerCase() === coinName.toLowerCase()
    );
    setDisplayCoin(filteredCoins);
    setSuggestions([]);
  };

  useEffect(() => {
    setDisplayCoin(allCoin);
  }, [allCoin]);

  return (
    <div className='home'>
      <div className="hero">
        <h1>Largest<br /> Crypto Marketplace</h1>
        <p>Welcome to the world's largest cryptocurrency marketplace. Sign up to explore more about cryptos.</p>

        <form onSubmit={searchHandler} style={{ position: 'relative' }} autoComplete="off">
          <input
            onChange={inputHandler}
            value={input}
            type="text"
            placeholder="Search crypto..."
            required
          />
          <button type="submit">Search</button>

          {suggestions.length > 0 && (
            <div className="suggestions-box">
              {suggestions.map((coin, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => suggestionClickHandler(coin.name)}
                >
                  {coin.name}
                </div>
              ))}
            </div>
          )}
        </form>
      </div>

      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Prices</p>
          <p style={{ textAlign: "center" }}>24Hr Change</p>
          <p className='market-cap'>Market Cap</p>
        </div>

        {displayCoin.slice(0, 10).map((item, index) => (
          <Link to ={`/coin/${item.id}`}className="table-layout" key={index}>
            <p>{item.market_cap_rank}</p>
            <div>
              <img src={item.image} alt={item.name} />
              <p>{item.name} - {item.symbol}</p>
            </div>
            <p>{currency.symbol} {item.current_price?.toLocaleString()}</p>
            <p className={item.price_change_percentage_24h > 0 ? "green" : "red"}>
              {Math.floor(item.price_change_percentage_24h * 100) / 100}%
            </p>
            <p className='market-cap'>{currency.symbol} {item.market_cap?.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;

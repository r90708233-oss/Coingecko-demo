"use client";
import { dummy_data } from "@/dummy_data";
import { news_data } from "@/newsdata";
import axios from "axios";
import { createContext, useState, useLayoutEffect } from "react";
export const CryptoDataContext = createContext();

export default function CryptoDataProvider({ children }) {
  const [cryptoData, setCryptoData] = useState(dummy_data);
  const [losers, setLosers] = useState([]);
  const [gainers, setGainers] = useState([]);
  const [newTokens, setNewTokens] = useState(dummy_data);
  const [news, setNews] = useState(news_data);

  const [loading, setLoading] = useState(false);

  const sortByPrice = async () => {
    if (!cryptoData) return;
    const priceSort = cryptoData.sort(
      (a, b) => Number(b.current_price) - Number(a.current_price)
    );
    setCryptoData(priceSort);
  };

  const sortBy24hPercent = async () => {
    if (!cryptoData) return;

    const percentChange = cryptoData.sort(
      (a, b) =>
        Number(b.price_change_percentage_24h) -
        Number(a.price_change_percentage_24h)
    );

    setCryptoData(percentChange);
  };

  const addToFavourite = async (symbol) => {
    let favourite = localStorage.getItem("_favourite");
    let fav = [];
    if (favourite) {
      fav = [favourite];
    }
    fav.push(symbol);
    localStorage.setItem("_favourite", fav);
  };

  useLayoutEffect(() => {
    // setTimeout(() => {
    //  fetchCryptoData();
    // }, 4000);

    let loser = cryptoData.sort(
      (a, b) =>
        Number(a.price_change_percentage_24h) -
        Number(b.price_change_percentage_24h)
    );

    setLosers(loser);
  }, []);

  return (
    <CryptoDataContext.Provider
      value={{
        cryptoData,
        losers,
        gainers,
        newTokens,
        news,
        loading,
        addToFavourite,

        sortByPrice,
        setCryptoData,

        sortBy24hPercent,
      }}
    >
      {children}
    </CryptoDataContext.Provider>
  );
}

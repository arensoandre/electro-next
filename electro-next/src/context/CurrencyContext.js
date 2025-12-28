'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

const exchangeRates = {
  BRL: 1,
  USD: 0.20,
  EUR: 0.18
};

const currencySymbols = {
  BRL: 'R$',
  USD: '$',
  EUR: '€'
};

const currencyNames = {
  BRL: 'BRL',
  USD: 'USD',
  EUR: 'EUR'
};

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('BRL');

  useEffect(() => {
    const savedCurrency = localStorage.getItem('electro-currency');
    if (savedCurrency && exchangeRates[savedCurrency]) {
      setCurrency(savedCurrency);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('electro-currency', currency);
  }, [currency]);

  const formatPrice = (priceInBRL) => {
    const convertedPrice = priceInBRL * exchangeRates[currency];
    return `${currencySymbols[currency]} ${convertedPrice.toFixed(2)}`;
  };

  const convertPrice = (priceInBRL) => {
    return priceInBRL * exchangeRates[currency];
  };

  const changeCurrency = (newCurrency) => {
    if (exchangeRates[newCurrency]) {
      setCurrency(newCurrency);
    }
  };

  return (
    <CurrencyContext.Provider value={{
      currency,
      currencyName: currencyNames[currency],
      currencySymbol: currencySymbols[currency],
      formatPrice,
      convertPrice,
      changeCurrency,
      availableCurrencies: Object.keys(exchangeRates)
    }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

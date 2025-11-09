const API_BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCryptoData = async (page = 1, perPage = 50) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=false&price_change_percentage=24h`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch crypto data');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching crypto data:', error);
    throw error;
  }
};

export const searchCrypto = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/search?query=${query}`);
    
    if (!response.ok) {
      throw new Error('Failed to search crypto');
    }
    
    const data = await response.json();
    return data.coins;
  } catch (error) {
    console.error('Error searching crypto:', error);
    throw error;
  }
};

export const fetchCoinDetails = async (coinId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=true`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch coin details');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching coin details:', error);
    throw error;
  }
};
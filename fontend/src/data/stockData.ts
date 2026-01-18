// Microsoft Stock dummy data
export const stockData = {
  company: 'Microsoft Corporation',
  symbol: 'MSFT',
  market: 'NASDAQ',
  currentPrice: 423.85,
  previousClose: 419.72,
  change: 4.13,
  changePercent: 0.98,
  predictedPrice: 428.50,
  predictionConfidence: 'High',
  signal: 'BULLISH' as 'BULLISH' | 'BEARISH' | 'NEUTRAL',
  volume: '24.5M',
  marketCap: '3.15T',
  peRatio: 35.2,
  fiftyTwoWeekHigh: 430.82,
  fiftyTwoWeekLow: 309.45,
};

export const technicalIndicators = {
  ma20: 415.32,
  ma50: 402.18,
  ma200: 378.45,
  rsi: 62.5,
  macd: {
    value: 3.24,
    signal: 2.18,
    histogram: 1.06,
  },
  bollingerBands: {
    upper: 435.20,
    middle: 415.32,
    lower: 395.44,
  },
};

export const historicalData = [
  { date: '2024-01-01', price: 375.28, predicted: null },
  { date: '2024-01-15', price: 388.47, predicted: null },
  { date: '2024-02-01', price: 397.58, predicted: null },
  { date: '2024-02-15', price: 404.87, predicted: null },
  { date: '2024-03-01', price: 415.50, predicted: null },
  { date: '2024-03-15', price: 421.65, predicted: null },
  { date: '2024-04-01', price: 419.72, predicted: null },
  { date: '2024-04-02', price: 423.85, predicted: 428.50 },
];

export const modelComparison = [
  { model: 'Linear Regression', predictedPrice: 425.20, accuracy: 82.5, rmse: 8.45 },
  { model: 'Random Forest', predictedPrice: 427.80, accuracy: 87.3, rmse: 6.82 },
  { model: 'LSTM Neural Network', predictedPrice: 428.50, accuracy: 91.2, rmse: 4.95 },
];

export const featureImportance = [
  { feature: 'Previous Day Close', importance: 0.28 },
  { feature: '20-Day Moving Average', importance: 0.22 },
  { feature: 'Trading Volume', importance: 0.18 },
  { feature: 'RSI Indicator', importance: 0.15 },
  { feature: 'MACD Signal', importance: 0.10 },
  { feature: 'Market Sentiment', importance: 0.07 },
];

export const predictionHistory = [
  { date: '2024-04-01', predicted: 420.50, actual: 419.72, direction: 'Bullish', accuracy: true },
  { date: '2024-03-28', predicted: 422.80, actual: 421.65, direction: 'Bullish', accuracy: true },
  { date: '2024-03-25', predicted: 418.20, actual: 415.50, direction: 'Bullish', accuracy: true },
  { date: '2024-03-22', predicted: 410.50, actual: 412.30, direction: 'Bullish', accuracy: true },
  { date: '2024-03-19', predicted: 408.00, actual: 404.87, direction: 'Bearish', accuracy: false },
];

export const chatbotResponses: Record<string, string> = {
  'what is lstm': 'LSTM (Long Short-Term Memory) is a type of recurrent neural network architecture that is well-suited for learning from sequential data like stock prices. Unlike traditional neural networks, LSTM can remember information for long periods, making it effective for time series prediction.',
  'what does bullish mean': 'A "Bullish" signal indicates that the model predicts the stock price will increase. It suggests positive market momentum and an upward price trend. This is represented by a green indicator in our system.',
  'what does bearish mean': 'A "Bearish" signal indicates that the model predicts the stock price will decrease. It suggests negative market momentum and a downward price trend. This is represented by a red indicator in our system.',
  'how is prediction made': 'Our prediction system uses historical stock data including prices, trading volumes, and technical indicators. The LSTM model analyzes patterns in this data to forecast the next day\'s closing price. The model considers factors like moving averages, RSI, MACD, and market sentiment.',
  'what is rsi': 'RSI (Relative Strength Index) is a momentum oscillator that measures the speed and magnitude of price movements. Values range from 0 to 100, with readings above 70 indicating overbought conditions and below 30 indicating oversold conditions.',
  'what is macd': 'MACD (Moving Average Convergence Divergence) is a trend-following momentum indicator. It shows the relationship between two moving averages of a stock\'s price and helps identify potential buy or sell signals.',
  'default': 'I\'m here to help you understand stock prediction concepts! You can ask me about LSTM, technical indicators (RSI, MACD), or what Bullish/Bearish signals mean. Note: This is for educational purposes only - not trading advice!',
};

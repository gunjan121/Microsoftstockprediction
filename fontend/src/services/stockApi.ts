export const getMicrosoftStock = async () => {
  const response = await fetch("http://127.0.0.1:8000/stock/microsoft");
  if (!response.ok) throw new Error("Failed to fetch stock data");
  return response.json();
};
 
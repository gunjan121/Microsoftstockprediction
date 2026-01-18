import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { getMicrosoftStock } from "@/services/stockApi";

//type StockOverviewProps = {
//  price: number;
  //lastUpdated: string;
//};


const StockOverview: React.FC = () => {
  const [price, setPrice] = useState<number | null>(null);

 useEffect(() => {
  const fetchData = async () => {
    const res = await fetch("http://127.0.0.1:8000/stock/microsoft");
    const data = await res.json();
    setPrice(data.price);
  };

  fetchData();
  const interval = setInterval(fetchData, 30000); // every 30 sec

  return () => clearInterval(interval);
}, []);


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Microsoft (MSFT)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {price ? (
          <p className="text-2xl font-bold">${price.toFixed(2)}</p>
        ) : (
          <p className="text-muted-foreground">Loading price...</p>
        )}
      </CardContent>
    </Card>
  );
};

export default StockOverview;

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { getMicrosoftStock } from "@/services/stockApi";

const DirectionalSignal: React.FC = () => {
  const [signal, setSignal] = useState<"Bullish" | "Bearish" | "Neutral">("Neutral");

  useEffect(() => {
    getMicrosoftStock()
      .then((res) => {
        if (Array.isArray(res) && res.length > 1) {
          const prices = res.map((d: any) => d.Close);
          const last = prices[prices.length - 1];
          const prev = prices[prices.length - 2];

          if (last > prev) setSignal("Bullish");
          else if (last < prev) setSignal("Bearish");
          else setSignal("Neutral");
        }
      })
      .catch(console.error);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Signal</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-3">
        {signal === "Bullish" && (
          <>
            <TrendingUp className="text-green-600" />
            <span className="text-green-600 font-semibold">Bullish</span>
          </>
        )}
        {signal === "Bearish" && (
          <>
            <TrendingDown className="text-red-600" />
            <span className="text-red-600 font-semibold">Bearish</span>
          </>
        )}
        {signal === "Neutral" && (
          <>
            <Minus className="text-gray-500" />
            <span className="text-gray-500 font-semibold">Neutral</span>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default DirectionalSignal;

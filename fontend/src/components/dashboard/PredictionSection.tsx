import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMicrosoftStock } from "@/services/stockApi";

type PredictionSectionProps = {
  currentPrice: number;
};

const PredictionSection: React.FC<PredictionSectionProps> = ({ currentPrice }) => {
  const [prediction, setPrediction] = useState<number | null>(null);

  useEffect(() => {
    getMicrosoftStock().then((data) => {
      if (Array.isArray(data) && data.length > 1) {
        const prices = data.map(d => d.Close);
        const avgChange = (prices[prices.length - 1] - prices[0]) / prices.length;
        setPrediction(prices[prices.length - 1] + avgChange);
      }
    });
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Next-Day Prediction</CardTitle>
      </CardHeader>
      <CardContent>
        {prediction ? (
          <p className="text-xl font-bold">${prediction.toFixed(2)}</p>
        ) : (
          <p className="text-muted-foreground">Calculating prediction...</p>
        )}
      </CardContent>
    </Card>
  );
};

export default PredictionSection;

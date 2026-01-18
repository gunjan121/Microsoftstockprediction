import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMicrosoftStock } from "@/services/stockApi";

const PriceChart: React.FC = () => {
  const [data, setData] = useState<{ Date: string; Close: number }[]>([]);

  useEffect(() => {
    getMicrosoftStock()
      .then((res) => {
        if (Array.isArray(res)) {
          const formatted = res.map((d: any) => ({
            Date: d.Date,
            Close: d.Close,
          }));
          setData(formatted);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Microsoft Stock Price Trend</CardTitle>
      </CardHeader>
      <CardContent style={{ height: 300 }}>
        {data.length === 0 ? (
          <p className="text-muted-foreground">Loading chart...</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="Date" hide />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line type="monotone" dataKey="Close" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default PriceChart;

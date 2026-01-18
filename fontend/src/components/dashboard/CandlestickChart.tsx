import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMicrosoftStock } from "@/services/stockApi";

const CandlestickChart: React.FC = () => {
  const [series, setSeries] = useState<any[]>([]);

  useEffect(() => {
    getMicrosoftStock()
      .then((res) => {
        if (Array.isArray(res)) {
          const formatted = res.map((d: any) => ({
            x: new Date(d.Date),
            y: [d.Open, d.High, d.Low, d.Close],
          }));
          setSeries([{ data: formatted }]);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Microsoft Candlestick Chart</CardTitle>
      </CardHeader>
      <CardContent>
        {series.length === 0 ? (
          <p className="text-muted-foreground">Loading chart...</p>
        ) : (
          <Chart
            type="candlestick"
            series={series}
            height={350}
            options={{
              chart: { toolbar: { show: false } },
              xaxis: { type: "datetime" },
              yaxis: { tooltip: { enabled: true } },
            }}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default CandlestickChart;

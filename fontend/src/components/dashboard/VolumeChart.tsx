import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMicrosoftStock } from "@/services/stockApi";

const VolumeChart: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getMicrosoftStock().then((res) => setData(res.data));
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trading Volume</CardTitle>
      </CardHeader>
      <CardContent style={{ height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="Date" hide />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Volume" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default VolumeChart;

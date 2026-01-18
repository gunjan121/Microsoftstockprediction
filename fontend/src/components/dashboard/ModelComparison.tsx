import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Cpu, Check, X } from 'lucide-react';
import { modelComparison } from '@/data/stockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const ModelComparison: React.FC = () => {
  const { formatPrice } = useCurrency();
  
  const colors = ['hsl(var(--chart-primary))', 'hsl(var(--primary))', 'hsl(var(--chart-prediction))'];

  return (
    <Card variant="elevated" className="col-span-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" />
          Model Comparison
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="accuracy" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="accuracy">Accuracy</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          
          <TabsContent value="accuracy" className="mt-4">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelComparison} layout="vertical" margin={{ left: 100 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--chart-grid))" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <YAxis type="category" dataKey="model" tick={{ fontSize: 12 }} width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Accuracy']}
                  />
                  <Bar dataKey="accuracy" radius={[0, 4, 4, 0]}>
                    {modelComparison.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
          
          <TabsContent value="predictions" className="mt-4">
            <div className="grid gap-4">
              {modelComparison.map((model, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: colors[index] }} 
                    />
                    <span className="font-medium">{model.model}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(model.predictedPrice)}</p>
                    <p className="text-xs text-muted-foreground">RMSE: {model.rmse}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="details" className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-sm font-medium text-muted-foreground">Model</th>
                    <th className="text-center py-2 px-3 text-sm font-medium text-muted-foreground">Predicted Price</th>
                    <th className="text-center py-2 px-3 text-sm font-medium text-muted-foreground">Accuracy</th>
                    <th className="text-center py-2 px-3 text-sm font-medium text-muted-foreground">RMSE</th>
                    <th className="text-center py-2 px-3 text-sm font-medium text-muted-foreground">Best</th>
                  </tr>
                </thead>
                <tbody>
                  {modelComparison.map((model, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-3 px-3 font-medium">{model.model}</td>
                      <td className="py-3 px-3 text-center">{formatPrice(model.predictedPrice)}</td>
                      <td className="py-3 px-3 text-center">
                        <Badge variant={model.accuracy > 90 ? 'bullish' : 'secondary'}>
                          {model.accuracy}%
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-center">{model.rmse}</td>
                      <td className="py-3 px-3 text-center">
                        {index === 2 ? (
                          <Check className="w-4 h-4 text-bullish mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ModelComparison;

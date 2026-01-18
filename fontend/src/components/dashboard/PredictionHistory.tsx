import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, TrendingUp, TrendingDown, Check, X } from 'lucide-react';
import { predictionHistory } from '@/data/stockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const PredictionHistory: React.FC = () => {
  const { formatPrice, currency } = useCurrency();

  return (
    <Card variant="elevated" className="col-span-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Prediction History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 text-sm font-medium text-muted-foreground">Date</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-muted-foreground">
                  Predicted ({currency})
                </th>
                <th className="text-center py-3 px-3 text-sm font-medium text-muted-foreground">
                  Actual ({currency})
                </th>
                <th className="text-center py-3 px-3 text-sm font-medium text-muted-foreground">Direction</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-muted-foreground">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {predictionHistory.map((item, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3">
                    {new Date(item.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </td>
                  <td className="py-3 px-3 text-center font-medium">{formatPrice(item.predicted)}</td>
                  <td className="py-3 px-3 text-center font-medium">{formatPrice(item.actual)}</td>
                  <td className="py-3 px-3 text-center">
                    <Badge 
                      variant={item.direction === 'Bullish' ? 'bullish' : 'bearish'}
                      className="gap-1"
                    >
                      {item.direction === 'Bullish' ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {item.direction}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {item.accuracy ? (
                      <div className="inline-flex items-center gap-1 text-bullish">
                        <Check className="w-4 h-4" />
                        <span className="text-sm">Correct</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 text-bearish">
                        <X className="w-4 h-4" />
                        <span className="text-sm">Wrong</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictionHistory;

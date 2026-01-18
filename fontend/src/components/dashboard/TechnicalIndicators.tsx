import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import { technicalIndicators } from '@/data/stockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const TechnicalIndicators: React.FC = () => {
  const { formatPrice } = useCurrency();
  
  const getRsiColor = (value: number) => {
    if (value > 70) return 'text-bearish';
    if (value < 30) return 'text-bullish';
    return 'text-foreground';
  };

  const getRsiLabel = (value: number) => {
    if (value > 70) return 'Overbought';
    if (value < 30) return 'Oversold';
    return 'Neutral';
  };

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Technical Indicators
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Moving Averages */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Moving Averages</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">MA 20</p>
              <p className="font-semibold">{formatPrice(technicalIndicators.ma20)}</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">MA 50</p>
              <p className="font-semibold">{formatPrice(technicalIndicators.ma50)}</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">MA 200</p>
              <p className="font-semibold">{formatPrice(technicalIndicators.ma200)}</p>
            </div>
          </div>
        </div>

        {/* RSI */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">RSI (14)</p>
            <div className="flex items-center gap-2">
              <span className={`font-semibold ${getRsiColor(technicalIndicators.rsi)}`}>
                {technicalIndicators.rsi.toFixed(1)}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded ${getRsiColor(technicalIndicators.rsi)} bg-current/10`}>
                {getRsiLabel(technicalIndicators.rsi)}
              </span>
            </div>
          </div>
          <Progress value={technicalIndicators.rsi} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Oversold (30)</span>
            <span>Overbought (70)</span>
          </div>
        </div>

        {/* MACD */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">MACD</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Value</p>
              <p className={`font-semibold ${technicalIndicators.macd.value >= 0 ? 'text-bullish' : 'text-bearish'}`}>
                {technicalIndicators.macd.value.toFixed(2)}
              </p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Signal</p>
              <p className="font-semibold">{technicalIndicators.macd.signal.toFixed(2)}</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Histogram</p>
              <p className={`font-semibold flex items-center justify-center gap-1 ${technicalIndicators.macd.histogram >= 0 ? 'text-bullish' : 'text-bearish'}`}>
                {technicalIndicators.macd.histogram >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {technicalIndicators.macd.histogram.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TechnicalIndicators;

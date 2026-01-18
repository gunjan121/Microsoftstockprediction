import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { SlidersHorizontal, AlertTriangle } from 'lucide-react';
import { stockData } from '@/data/stockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const ScenarioSimulation: React.FC = () => {
  const [volatility, setVolatility] = useState(50);
  const { formatPrice } = useCurrency();
  
  // Simulate price impact based on volatility
  const basePrice = stockData.predictedPrice;
  const volatilityImpact = (volatility - 50) / 50; // -1 to 1
  const priceChange = basePrice * volatilityImpact * 0.05; // Max 5% change
  const simulatedPrice = basePrice + priceChange;
  
  const getVolatilityLabel = () => {
    if (volatility < 33) return { label: 'Low', color: 'bullish' };
    if (volatility < 66) return { label: 'Medium', color: 'neutral' };
    return { label: 'High', color: 'bearish' };
  };

  const volatilityInfo = getVolatilityLabel();

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-primary" />
          Scenario Simulation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          What-if market conditions change?
        </p>
        
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Market Volatility</span>
              <Badge 
                variant={volatilityInfo.color === 'bullish' ? 'bullish' : volatilityInfo.color === 'bearish' ? 'bearish' : 'neutral'}
              >
                {volatilityInfo.label}
              </Badge>
            </div>
            <Slider
              value={[volatility]}
              onValueChange={(value) => setVolatility(value[0])}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low Volatility</span>
              <span>High Volatility</span>
            </div>
          </div>
          
          <div className="p-4 rounded-lg bg-muted/50 text-center">
            <p className="text-sm text-muted-foreground mb-1">Simulated Price</p>
            <p className="text-2xl font-bold">{formatPrice(simulatedPrice)}</p>
            <p className={`text-sm ${priceChange >= 0 ? 'text-bullish' : 'text-bearish'}`}>
              {priceChange >= 0 ? '+' : ''}{formatPrice(priceChange)} from base prediction
            </p>
          </div>
          
          {volatility > 66 && (
            <div className="p-3 rounded-lg bg-bearish/10 border border-bearish/20 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-bearish mt-0.5" />
              <p className="text-xs text-muted-foreground">
                High volatility scenarios have increased uncertainty. Predictions may be less reliable.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ScenarioSimulation;

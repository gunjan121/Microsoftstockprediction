import React, { useEffect, useState } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StockOverview from '@/components/dashboard/StockOverview';
import DirectionalSignal from '@/components/dashboard/DirectionalSignal';
import PredictionSection from '@/components/dashboard/PredictionSection';
import PriceChart from '@/components/dashboard/PriceChart';
import CandlestickChart from '@/components/dashboard/CandlestickChart';
import TechnicalIndicators from '@/components/dashboard/TechnicalIndicators';
import ExplainableAI from '@/components/dashboard/ExplainableAI';
import ModelComparison from '@/components/dashboard/ModelComparison';
import ScenarioSimulation from '@/components/dashboard/ScenarioSimulation';
import PredictionHistory from '@/components/dashboard/PredictionHistory';
import Chatbot from '@/components/Chatbot';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [stockData, setStockData] = useState<any[]>([]);
  const [price, setPrice] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  // Fetch real Microsoft stock data from FastAPI
  const fetchStock = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/stock/microsoft");
      const data = await res.json();
      setStockData(data);
      if (data.length > 0) {
        setPrice(data[data.length - 1].Close);
        setLastUpdated(new Date().toLocaleTimeString());
      }
    } catch (error) {
      console.error("Failed to fetch Microsoft stock data", error);
    }
  };

  // Auto refresh every 30 seconds
  useEffect(() => {
    fetchStock();
    const interval = setInterval(fetchStock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <StockOverview price={price} lastUpdated={lastUpdated} />
            <DirectionalSignal stockData={stockData} />
            <PredictionSection currentPrice={price} stockData={stockData} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <PriceChart stockData={stockData} />
            <CandlestickChart stockData={stockData} />

            <div className="grid md:grid-cols-2 gap-6">
              <TechnicalIndicators />
              <ExplainableAI />
            </div>
          </div>

          {/* Full Width */}
          <ModelComparison />
          <div className="lg:col-span-2">
            <ScenarioSimulation />
          </div>
          <PredictionHistory />
        </div>

        
      </main>

       

      <Chatbot />
    </div>
  );
};

export default Dashboard;

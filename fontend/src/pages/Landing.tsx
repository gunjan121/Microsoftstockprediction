import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  TrendingUp,
  Shield,
  Brain,
  BarChart3,
  Zap,
  DollarSign,
  ArrowRight,
  CheckCircle,
  Database,
  Cog,
  LineChart,
  Monitor,
  ChevronRight,
} from 'lucide-react';

const features = [
  { icon: Brain, title: 'Machine Learning Prediction', description: 'Next-day stock price prediction using LSTM neural networks' },
  { icon: TrendingUp, title: 'Trend Direction Analysis', description: 'Indicates bullish, bearish, or neutral market trends' },
  { icon: DollarSign, title: 'Currency Display', description: 'Shows stock prices in USD and INR formats' },
  { icon: BarChart3, title: 'Model Performance Comparison', description: 'Compares Linear Regression, Random Forest, and LSTM models' },
  { icon: Zap, title: 'Prediction Explanation', description: 'Displays important indicators influencing predictions' },
  { icon: Shield, title: 'User Authentication', description: 'Secure login system for authorized users' },
];

const workflowSteps = [
  { icon: Database, label: 'Data Collection', description: 'Yahoo Finance (MSFT historical data)' },
  { icon: Cog, label: 'Preprocessing', description: 'Cleaning and normalization' },
  { icon: BarChart3, label: 'Feature Engineering', description: 'Technical indicators' },
  { icon: Brain, label: 'Train / Test Split', description: 'Model validation' },
  { icon: LineChart, label: 'Prediction', description: 'Next-day forecast' },
  { icon: Monitor, label: 'Visualization', description: 'Dashboard charts & metrics' },
];

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">StockPredict</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
            <Link to="/register"><Button size="sm">Create Account</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Microsoft Stock Prediction System
          </h1>

          <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Predicting next-day stock direction using Machine Learning
          </p>

          <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">
            This project analyzes real historical Microsoft (MSFT) stock data from Yahoo Finance
            and predicts next-day price direction using machine learning models.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login"><Button size="lg" className="gap-2">Login <ArrowRight className="w-5 h-5" /></Button></Link>
            <Link to="/register"><Button variant="outline" size="lg">Create Account</Button></Link>
            <Link to="/dashboard"><Button variant="secondary" size="lg">Demo Access</Button></Link>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Problem Statement</h2>
              <p className="text-muted-foreground text-lg">
                Stock price prediction is challenging due to market volatility, non-linear patterns,
                and rapidly changing conditions. Traditional models often fail to capture sequential
                dependencies in financial time-series data.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Proposed Solution */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Proposed Solution</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We use supervised machine learning and LSTM neural networks to analyze historical MSFT stock data
            and predict next-day price direction. Model performance is evaluated using train-test split and backtesting.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Database className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold">Real Market Data</h3>
              <p className="text-sm text-muted-foreground">Yahoo Finance (yfinance API)</p>
            </Card>

            <Card className="p-6 text-center">
              <Brain className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold">Machine Learning Models</h3>
              <p className="text-sm text-muted-foreground">LSTM, Regression, Random Forest</p>
            </Card>

            <Card className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold">Backtested Results</h3>
              <p className="text-sm text-muted-foreground">Directional accuracy around 55–60%</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <feature.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Workflow */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">System Workflow</h2>

          <div className="flex flex-wrap justify-center items-center gap-6 max-w-5xl mx-auto">
            {workflowSteps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center w-36 text-center">
                  <step.icon className="w-10 h-10 text-primary mb-2" />
                  <h4 className="font-semibold text-sm">{step.label}</h4>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {index < workflowSteps.length - 1 && <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Model Performance */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card>
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-4">Model Performance</h2>
                <p className="text-muted-foreground mb-4">
                  Performance evaluated using historical test data and backtesting.
                </p>

                <div className="space-y-3">
                  <div className="flex gap-2 items-center"><CheckCircle className="w-4 h-4 text-primary" /> Direction Accuracy: ~58%</div>
                  <div className="flex gap-2 items-center"><CheckCircle className="w-4 h-4 text-primary" /> RMSE and MAE metrics</div>
                  <div className="flex gap-2 items-center"><CheckCircle className="w-4 h-4 text-primary" /> No future data leakage</div>
                </div>
              </div>

              <div className="bg-muted/50 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-primary bg-primary/10 mb-4">
                    <span className="text-3xl font-bold text-primary">58%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Directional Accuracy (Test Data)</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

    </div>
  );
};

export default Landing;

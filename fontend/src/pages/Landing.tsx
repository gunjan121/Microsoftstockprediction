import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
  GraduationCap,
  ChevronRight,
} from 'lucide-react';

const features = [
  { icon: Brain, title: 'ML-Powered Predictions', description: 'Next-day price forecasting using LSTM neural networks' },
  { icon: TrendingUp, title: 'Directional Signals', description: 'Clear Bullish, Bearish, or Neutral market indicators' },
  { icon: DollarSign, title: 'Currency Toggle', description: 'View prices in USD or INR with real-time conversion' },
  { icon: BarChart3, title: 'Model Comparison', description: 'Compare Linear Regression, Random Forest & LSTM' },
  { icon: Zap, title: 'Explainable AI', description: 'Understand the factors driving each prediction' },
  { icon: Shield, title: 'Secure Authentication', description: 'Two-step verification for account security' },
];

const workflowSteps = [
  { icon: Database, label: 'Data Collection', description: 'Historical stock data' },
  { icon: Cog, label: 'Preprocessing', description: 'Data cleaning & normalization' },
  { icon: BarChart3, label: 'Feature Engineering', description: 'Technical indicators' },
  { icon: Brain, label: 'ML Model', description: 'LSTM neural network' },
  { icon: LineChart, label: 'Prediction', description: 'Next-day forecast' },
  { icon: Monitor, label: 'Visualization', description: 'Interactive dashboard' },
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
            <Link to="/login">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Create Account</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        
        <div className="relative container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            <GraduationCap className="w-3 h-3 mr-1" />
            Academic Research Project
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Welcome to Microsoft
            <br />
            <span className="text-primary-foreground/90">Stock Prediction System</span>
          </h1>
          
          <p className="text-xl text-primary-foreground/80 mb-4 max-w-2xl mx-auto">
            Predicting next-day stock movement using Machine Learning
          </p>
          
          <p className="text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
            Our system analyzes historical Microsoft stock data to forecast market direction
            and price trends using advanced LSTM neural networks and machine learning algorithms.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button variant="hero" size="xl" className="gap-2">
                Login <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="hero-outline" size="xl">
                Create Account
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="glass" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
                Demo Access
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-20">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card variant="elevated" className="border-l-4 border-l-primary">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-primary">Problem Statement</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Stock price prediction is a challenging task due to market <strong className="text-foreground">volatility</strong>, 
                  <strong className="text-foreground"> non-linear patterns</strong>, and <strong className="text-foreground">rapidly changing market conditions</strong>. 
                  Traditional analysis methods often fail to capture the complex relationships 
                  between various market factors and price movements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Proposed Solution */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Proposed Solution</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our system leverages <strong className="text-foreground">Machine Learning</strong> and 
              <strong className="text-foreground"> LSTM (Long Short-Term Memory)</strong> neural networks 
              to analyze historical Microsoft stock data and predict next-day price movements with high accuracy.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card variant="elevated" className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Historical Data</h3>
                <p className="text-sm text-muted-foreground">5+ years of MSFT stock data for robust training</p>
              </Card>
              <Card variant="elevated" className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">LSTM Networks</h3>
                <p className="text-sm text-muted-foreground">Deep learning for sequential pattern recognition</p>
              </Card>
              <Card variant="elevated" className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">91%+ Accuracy</h3>
                <p className="text-sm text-muted-foreground">Validated model performance metrics</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive prediction system with advanced analytics and visualization
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                variant="elevated" 
                className="group hover:border-primary/50 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Workflow */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">System Workflow</h2>
            <p className="text-muted-foreground">End-to-end machine learning pipeline</p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-4">
              {workflowSteps.map((step, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center text-center w-32">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-3 shadow-soft">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{step.label}</h4>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <ChevronRight className="w-6 h-6 text-muted-foreground hidden md:block" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prediction Confidence */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card variant="elevated" className="overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8 flex flex-col justify-center">
                  <h2 className="text-2xl font-bold mb-4">Prediction Confidence Score</h2>
                  <p className="text-muted-foreground mb-6">
                    Each prediction comes with a confidence level based on historical model performance
                    and current market conditions.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-bullish" />
                      <span>High confidence: Strong historical accuracy</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-neutral" />
                      <span>Medium confidence: Moderate certainty</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-bearish" />
                      <span>Low confidence: High market volatility</span>
                    </div>
                  </div>
                </div>
                <div className="bg-muted/50 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-primary bg-primary/10 mb-4">
                      <span className="text-3xl font-bold text-primary">91%</span>
                    </div>
                    <p className="text-sm text-muted-foreground">LSTM Model Accuracy</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Academic Disclaimer */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Card className="border-dashed border-2 bg-background/50">
              <CardContent className="p-6">
                <GraduationCap className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Academic Disclaimer</h3>
                <p className="text-muted-foreground">
                  This system is developed <strong className="text-foreground">strictly for academic and research purposes</strong> and 
                  is not intended for real trading or investment decisions. All predictions are based on 
                  historical data and should not be considered as financial advice.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">StockPredict</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Developed as an Academic Research Project
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <Badge variant="secondary">Python</Badge>
              <Badge variant="secondary">Machine Learning</Badge>
              <Badge variant="secondary">LSTM</Badge>
              <Badge variant="secondary">TensorFlow</Badge>
              <Badge variant="secondary">Data Visualization</Badge>
              <Badge variant="secondary">React</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Microsoft Stock Prediction System. Academic Use Only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

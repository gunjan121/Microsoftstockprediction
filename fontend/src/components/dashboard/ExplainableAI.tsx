import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lightbulb, Brain } from 'lucide-react';
import { featureImportance } from '@/data/stockData';

const ExplainableAI: React.FC = () => {
  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          Why This Prediction?
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Top factors influencing today's prediction
        </p>
        <div className="space-y-4">
          {featureImportance.map((feature, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{feature.feature}</span>
                <span className="text-muted-foreground">{(feature.importance * 100).toFixed(0)}%</span>
              </div>
              <Progress 
                value={feature.importance * 100} 
                className="h-2"
              />
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 rounded-lg bg-muted/50 flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-primary mt-0.5" />
          <p className="text-xs text-muted-foreground">
            These importance scores are calculated using SHAP (SHapley Additive exPlanations) values
            to explain the output of our machine learning model.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExplainableAI;

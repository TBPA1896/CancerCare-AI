import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InsightBox from "@/components/InsightBox";
import { modelMetrics } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const cancerTypes = ["Lung", "Breast", "Colorectal", "Prostate", "Stomach"];
const COLORS = ["hsl(175, 65%, 38%)", "hsl(220, 70%, 50%)", "hsl(280, 60%, 55%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 51%)"];

const CancerType = () => {
  const [result, setResult] = useState<null | { predicted: string; probabilities: { type: string; prob: number }[] }>(null);

  const runClassification = () => {
    const probs = cancerTypes.map((t) => ({
      type: t,
      prob: Math.round((Math.random() * 0.3 + (t === "Breast" ? 0.5 : 0.05)) * 100) / 100,
    }));
    const total = probs.reduce((s, p) => s + p.prob, 0);
    probs.forEach((p) => (p.prob = Math.round((p.prob / total) * 100)));
    const predicted = probs.reduce((a, b) => (a.prob > b.prob ? a : b));
    setResult({ predicted: predicted.type, probabilities: probs });
  };

  const confusionData = cancerTypes.map((type, i) => ({
    type,
    ...Object.fromEntries(cancerTypes.map((t, j) => [t, modelMetrics.confusionMatrix[i]?.[j] ?? 0])),
  }));

  const comparisonData = [
    { metric: "Accuracy", RF: modelMetrics.cancerType.randomForest.accuracy, XGB: modelMetrics.cancerType.xgboost.accuracy },
    { metric: "Weighted F1", RF: modelMetrics.cancerType.randomForest.weightedF1, XGB: modelMetrics.cancerType.xgboost.weightedF1 },
    { metric: "Macro F1", RF: modelMetrics.cancerType.randomForest.macroF1, XGB: modelMetrics.cancerType.xgboost.macroF1 },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Cancer Type Classification</h1>
        <p className="module-description">Week 4 — Multi-class classification using Random Forest</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Patient Features</h3>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Age</Label>
              <Input type="number" defaultValue="58" />
            </div>
            <div>
              <Label className="text-xs">Gender</Label>
              <Select defaultValue="female">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">BMI</Label>
              <Input type="number" step="0.1" defaultValue="25.3" />
            </div>
            <div>
              <Label className="text-xs">Tumor Size (cm)</Label>
              <Input type="number" step="0.1" defaultValue="3.2" />
            </div>
            <Button onClick={runClassification} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Classify Cancer Type
            </Button>
          </div>

          {result && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-5 p-4 rounded-lg border border-border">
              <p className="stat-label">Predicted Type</p>
              <p className="text-xl font-bold mt-1 text-accent">{result.predicted}</p>
              <div className="mt-3 space-y-1.5">
                {result.probabilities.map((p) => (
                  <div key={p.type} className="flex items-center gap-2">
                    <span className="text-xs w-20 text-muted-foreground">{p.type}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${p.prob}%` }} />
                    </div>
                    <span className="text-xs font-mono w-10 text-right">{p.prob}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <div className="metric-card lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">Model Comparison: Random Forest vs XGBoost</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 1]} tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="RF" fill="hsl(220, 70%, 50%)" radius={[4, 4, 0, 0]} name="Random Forest" />
              <Bar dataKey="XGB" fill="hsl(175, 65%, 38%)" radius={[4, 4, 0, 0]} name="XGBoost" />
            </BarChart>
          </ResponsiveContainer>

          <h3 className="text-sm font-semibold mb-3 mt-6">Confusion Matrix Heatmap</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="p-2 text-left text-muted-foreground">Actual \ Pred</th>
                  {cancerTypes.map((t) => <th key={t} className="p-2 text-center text-muted-foreground">{t}</th>)}
                </tr>
              </thead>
              <tbody>
                {cancerTypes.map((type, i) => (
                  <tr key={type}>
                    <td className="p-2 font-medium">{type}</td>
                    {cancerTypes.map((_, j) => {
                      const val = modelMetrics.confusionMatrix[i]?.[j] ?? 0;
                      const maxVal = Math.max(...(modelMetrics.confusionMatrix[i] ?? []));
                      const intensity = val / maxVal;
                      return (
                        <td key={j} className="p-2 text-center" style={{
                          backgroundColor: i === j
                            ? `hsla(175, 65%, 38%, ${intensity * 0.5})`
                            : `hsla(0, 72%, 51%, ${intensity * 0.3})`,
                        }}>
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <InsightBox>
        <p>XGBoost outperforms Random Forest by <strong>4% accuracy</strong> and <strong>5% macro-F1</strong>. Class imbalance is evident: Stomach cancer (smallest class) has the lowest per-class recall. Consider SMOTE or class-weight adjustments. The confusion matrix shows most misclassifications occur between Colorectal and Stomach types, suggesting overlapping feature distributions.</p>
      </InsightBox>
    </div>
  );
};

export default CancerType;

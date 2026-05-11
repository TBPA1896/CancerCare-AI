import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InsightBox from "@/components/InsightBox";
import { modelMetrics } from "@/lib/mockData";

const RiskPrediction = () => {
  const [result, setResult] = useState<null | { probability: number; risk: string }>(null);
  const [age, setAge] = useState("55");
  const [gender, setGender] = useState("male");
  const [smoking, setSmoking] = useState("yes");
  const [bmi, setBmi] = useState("27");

  const runPrediction = () => {
    const ageN = parseInt(age);
    const bmiN = parseFloat(bmi);
    let prob = 0.15;
    if (ageN > 60) prob += 0.2;
    else if (ageN > 45) prob += 0.1;
    if (smoking === "yes") prob += 0.25;
    if (bmiN > 30) prob += 0.1;
    else if (bmiN > 25) prob += 0.05;
    if (gender === "male") prob += 0.05;
    prob = Math.min(prob, 0.95);
    setResult({ probability: Math.round(prob * 100), risk: prob > 0.5 ? "High" : prob > 0.3 ? "Moderate" : "Low" });
  };

  const metricsData = [
    { metric: "Accuracy", LR: modelMetrics.riskPrediction.logisticRegression.accuracy, DT: modelMetrics.riskPrediction.decisionTree.accuracy },
    { metric: "Precision", LR: modelMetrics.riskPrediction.logisticRegression.precision, DT: modelMetrics.riskPrediction.decisionTree.precision },
    { metric: "Recall", LR: modelMetrics.riskPrediction.logisticRegression.recall, DT: modelMetrics.riskPrediction.decisionTree.recall },
    { metric: "F1 Score", LR: modelMetrics.riskPrediction.logisticRegression.f1, DT: modelMetrics.riskPrediction.decisionTree.f1 },
    { metric: "AUC-ROC", LR: modelMetrics.riskPrediction.logisticRegression.auc, DT: modelMetrics.riskPrediction.decisionTree.auc },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Cancer Risk Prediction</h1>
        <p className="module-description">Week 3 — Binary classification using Logistic Regression & Decision Tree</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="metric-card lg:col-span-1">
          <h3 className="text-sm font-semibold mb-4">Patient Input</h3>
          <div className="space-y-4">
            <div>
              <Label className="text-xs">Age</Label>
              <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div>
              <Label className="text-xs">Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Smoking</Label>
              <Select value={smoking} onValueChange={setSmoking}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">BMI</Label>
              <Input type="number" step="0.1" value={bmi} onChange={(e) => setBmi(e.target.value)} />
            </div>
            <Button onClick={runPrediction} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Run Prediction
            </Button>
          </div>

          {result && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-5 p-4 rounded-lg border border-border">
              <p className="stat-label">Cancer Risk Probability</p>
              <p className="stat-value mt-1">{result.probability}%</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                result.risk === "High" ? "bg-destructive/10 text-destructive" :
                result.risk === "Moderate" ? "bg-warning/10 text-warning" :
                "bg-success/10 text-success"
              }`}>
                {result.risk} Risk
              </span>
            </motion.div>
          )}
        </div>

        <div className="metric-card lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">Model Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={metricsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 1]} tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="LR" fill="hsl(220, 70%, 50%)" radius={[4, 4, 0, 0]} name="Logistic Regression" />
              <Bar dataKey="DT" fill="hsl(175, 65%, 38%)" radius={[4, 4, 0, 0]} name="Decision Tree" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <InsightBox>
        <p>Logistic Regression outperforms Decision Tree across all metrics, with a notable AUC-ROC of <strong>0.92 vs 0.88</strong>. The model shows slight demographic bias: higher false-negative rates in patients under 40 and males. Consider ensemble methods or fairness-aware training for clinical deployment. Smoking and age remain the strongest predictive features.</p>
      </InsightBox>
    </div>
  );
};

export default RiskPrediction;

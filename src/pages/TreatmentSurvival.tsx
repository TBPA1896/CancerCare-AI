import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InsightBox from "@/components/InsightBox";
import { modelMetrics, samplePatients } from "@/lib/mockData";

const TreatmentSurvival = () => {
  const [survivalResult, setSurvivalResult] = useState<null | number>(null);

  const predictSurvival = () => {
    setSurvivalResult(Math.round(18 + Math.random() * 40));
  };

  const subgroupData = [
    { group: "Male <50", mae: 4.8, r2: 0.81 },
    { group: "Male 50+", mae: 5.5, r2: 0.76 },
    { group: "Female <50", mae: 4.2, r2: 0.84 },
    { group: "Female 50+", mae: 5.9, r2: 0.72 },
  ];

  const survivalScatter = samplePatients.map((p) => ({
    age: p.age,
    survival: p.survivalMonths,
    name: p.name,
  }));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Treatment & Survival Analytics</h1>
        <p className="module-description">Week 5 — XGBoost classification & Gradient Boosting regression</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="metric-card text-center">
          <p className="stat-label">MAE</p>
          <p className="stat-value text-accent">{modelMetrics.survival.mae}</p>
          <p className="text-xs text-muted-foreground mt-1">months</p>
        </div>
        <div className="metric-card text-center">
          <p className="stat-label">R² Score</p>
          <p className="stat-value text-info">{modelMetrics.survival.r2}</p>
        </div>
        <div className="metric-card text-center">
          <p className="stat-label">RMSE</p>
          <p className="stat-value text-warning">{modelMetrics.survival.rmse}</p>
          <p className="text-xs text-muted-foreground mt-1">months</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Predict Survival</h3>
          <div className="space-y-3">
            <div><Label className="text-xs">Age</Label><Input type="number" defaultValue="60" /></div>
            <div><Label className="text-xs">Cancer Stage</Label>
              <Select defaultValue="III">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["I","II","III","IV"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Treatment</Label>
              <Select defaultValue="chemo">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="surgery">Surgery</SelectItem>
                  <SelectItem value="chemo">Chemotherapy</SelectItem>
                  <SelectItem value="radiation">Radiation</SelectItem>
                  <SelectItem value="combined">Combined</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={predictSurvival} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Predict Survival
            </Button>
            {survivalResult && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-lg border border-border text-center">
                <p className="stat-label">Predicted Survival</p>
                <p className="stat-value text-accent mt-1">{survivalResult}</p>
                <p className="text-xs text-muted-foreground">months</p>
              </motion.div>
            )}
          </div>
        </div>

        <div className="metric-card lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">Performance by Demographic Subgroup</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={subgroupData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="group" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 1]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Bar yAxisId="left" dataKey="mae" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} name="MAE" />
              <Bar yAxisId="right" dataKey="r2" fill="hsl(175, 65%, 38%)" radius={[4, 4, 0, 0]} name="R²" />
            </BarChart>
          </ResponsiveContainer>

          <h3 className="text-sm font-semibold mb-3 mt-4">Age vs Survival (Patient Data)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="age" name="Age" tick={{ fontSize: 11 }} />
              <YAxis dataKey="survival" name="Survival (mo)" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Scatter data={survivalScatter} fill="hsl(220, 70%, 50%)" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <InsightBox>
        <p>The survival regression model achieves an <strong>R² of 0.78</strong> and <strong>MAE of 5.2 months</strong>. Performance varies across demographics — Female patients under 50 have the best predictions (R²=0.84), while older females show higher error. SHAP analysis (placeholder) suggests cancer stage and treatment modality are the top predictors. Consider adding comorbidity features for improved accuracy.</p>
      </InsightBox>
    </div>
  );
};

export default TreatmentSurvival;

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LineChart, Line } from "recharts";
import InsightBox from "@/components/InsightBox";
import { epidemiologyData } from "@/lib/mockData";

const CancerLandscape = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Cancer Landscape</h1>
        <p className="module-description">Week 1 — Epidemiology & AI Overview</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Incidence by Age & Gender</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={epidemiologyData.incidenceByAge}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="age" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(214, 20%, 90%)' }} />
              <Bar dataKey="male" fill="hsl(220, 70%, 50%)" radius={[4, 4, 0, 0]} name="Male" />
              <Bar dataKey="female" fill="hsl(175, 65%, 38%)" radius={[4, 4, 0, 0]} name="Female" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Mortality Rate by Region (per 100k)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={epidemiologyData.mortalityByRegion} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="region" tick={{ fontSize: 11 }} width={100} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="rate" fill="hsl(0, 72%, 51%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Lifestyle Risk Factors (Relative Risk Increase %)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={epidemiologyData.lifestyleFactors}>
              <PolarGrid stroke="hsl(214, 20%, 90%)" />
              <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis tick={{ fontSize: 10 }} />
              <Radar dataKey="riskIncrease" stroke="hsl(175, 65%, 38%)" fill="hsl(175, 65%, 38%)" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Global Cancer Burden (Cases vs Deaths)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={epidemiologyData.cancerTypes}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="type" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
              <Tooltip formatter={(val: number) => val.toLocaleString()} contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="cases" fill="hsl(220, 70%, 50%)" radius={[4, 4, 0, 0]} name="Cases" />
              <Bar dataKey="deaths" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} name="Deaths" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <InsightBox>
        <p><strong>Key Patterns:</strong> Cancer incidence rises sharply after age 45, with males showing higher rates in the 60+ age group (primarily lung and prostate). Smoking remains the #1 modifiable risk factor (25% risk increase). East Asia and Europe show the highest mortality rates, partly due to aging demographics and high lung cancer prevalence. Disparities exist in access to early screening across regions, leading to later-stage diagnoses in lower-income areas.</p>
      </InsightBox>
    </div>
  );
};

export default CancerLandscape;

import { motion } from "framer-motion";
import { Users, Brain, Target, FlaskConical, Activity, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import MetricCard from "@/components/MetricCard";
import InsightBox from "@/components/InsightBox";
import { dashboardStats, epidemiologyData, samplePatients } from "@/lib/mockData";

const recentActivity = [
  { action: "Risk prediction run", patient: "Patient E-5523", time: "2 min ago" },
  { action: "New patient added", patient: "Patient H-8834", time: "15 min ago" },
  { action: "Segmentation updated", patient: "Cluster refresh", time: "1 hour ago" },
  { action: "Treatment model retrained", patient: "XGBoost v2.1", time: "3 hours ago" },
];

const COLORS = [
  "hsl(175, 65%, 38%)",
  "hsl(220, 70%, 50%)",
  "hsl(280, 60%, 55%)",
  "hsl(38, 92%, 50%)",
  "hsl(0, 72%, 51%)",
  "hsl(152, 60%, 40%)",
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Dashboard</h1>
        <p className="module-description">AI-Powered Cancer Care: From Detection to Recovery</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Patients" value={dashboardStats.totalPatients.toLocaleString()} icon={Users} color="accent" trend="+124 this month" />
        <MetricCard label="AI Models Active" value={dashboardStats.modelsDeployed} icon={Brain} color="info" trend="All operational" />
        <MetricCard label="Avg Accuracy" value={`${dashboardStats.avgAccuracy}%`} icon={Target} color="success" trend="+2.1% improvement" />
        <MetricCard label="Active Studies" value={dashboardStats.activeStudies} icon={FlaskConical} color="warning" trend="3 pending review" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 metric-card">
          <h3 className="text-sm font-semibold mb-4">Cancer Incidence by Age Group</h3>
          <ResponsiveContainer width="100%" height={280}>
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
          <h3 className="text-sm font-semibold mb-4">Cases by Cancer Type</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={epidemiologyData.cancerTypes} dataKey="cases" nameKey="type" cx="50%" cy="50%" outerRadius={90} innerRadius={50}>
                {epidemiologyData.cancerTypes.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val: number) => val.toLocaleString()} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {epidemiologyData.cancerTypes.map((t, i) => (
              <span key={t.type} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                {t.type}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.patient}</p>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <InsightBox title="System Overview">
          <p>The AI-Powered Cancer Care platform integrates <strong>6 machine learning models</strong> spanning risk assessment, classification, survival prediction, patient segmentation, and recurrence analysis. Current model ensemble achieves <strong>85.2% average accuracy</strong> across all tasks. Key areas for improvement include rare cancer type classification (stomach, liver) where class imbalance reduces performance.</p>
        </InsightBox>
      </div>

      <div className="metric-card">
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-accent" /> Recent Patients
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">ID</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Age</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Gender</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Cancer Type</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Stage</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Treatment</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase">Recurrence</th>
              </tr>
            </thead>
            <tbody>
              {samplePatients.slice(0, 5).map((p) => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2.5 px-3 font-mono text-xs">{p.name}</td>
                  <td className="py-2.5 px-3">{p.age}</td>
                  <td className="py-2.5 px-3">{p.gender}</td>
                  <td className="py-2.5 px-3">{p.cancerType}</td>
                  <td className="py-2.5 px-3"><span className="px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground">{p.stage}</span></td>
                  <td className="py-2.5 px-3 text-xs">{p.treatment}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.recurrence ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'}`}>
                      {p.recurrence ? 'Yes' : 'No'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

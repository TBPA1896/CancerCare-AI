import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import InsightBox from "@/components/InsightBox";
import { modelMetrics, featureImportance, pathwayNodes, pathwayEdges } from "@/lib/mockData";

const RecurrencePathways = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Recurrence & Treatment Pathways</h1>
        <p className="module-description">Week 7 — Recurrence prediction & NetworkX pathway graph</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="metric-card text-center">
          <p className="stat-label">Accuracy</p>
          <p className="stat-value text-accent">{(modelMetrics.recurrence.accuracy * 100).toFixed(0)}%</p>
        </div>
        <div className="metric-card text-center">
          <p className="stat-label">AUC-ROC</p>
          <p className="stat-value text-info">{modelMetrics.recurrence.auc}</p>
        </div>
        <div className="metric-card text-center">
          <p className="stat-label">Precision</p>
          <p className="stat-value text-success">{(modelMetrics.recurrence.precision * 100).toFixed(0)}%</p>
        </div>
        <div className="metric-card text-center">
          <p className="stat-label">Recall</p>
          <p className="stat-value text-warning">{(modelMetrics.recurrence.recall * 100).toFixed(0)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Feature Importance (Recurrence Model)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis type="number" domain={[0, 0.3]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="feature" tick={{ fontSize: 11 }} width={120} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="importance" fill="hsl(175, 65%, 38%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">Treatment Pathway Graph</h3>
          <div className="relative w-full h-[300px] bg-muted/30 rounded-lg overflow-hidden">
            <svg width="100%" height="100%" viewBox="0 0 700 400" className="p-2">
              <defs>
                <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="hsl(215, 16%, 47%)" />
                </marker>
              </defs>
              {pathwayEdges.map((edge, i) => {
                const from = pathwayNodes.find((n) => n.id === edge.from);
                const to = pathwayNodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;
                const isHighRisk = edge.to === "recurrence" || edge.to === "palliative";
                return (
                  <g key={i}>
                    <line
                      x1={from.x + 50}
                      y1={from.y + 15}
                      x2={to.x}
                      y2={to.y + 15}
                      stroke={isHighRisk ? "hsl(0, 72%, 51%)" : "hsl(215, 16%, 77%)"}
                      strokeWidth={Math.max(1, edge.weight / 15)}
                      strokeOpacity={0.6}
                      markerEnd="url(#arrowhead)"
                    />
                    <text
                      x={(from.x + 50 + to.x) / 2}
                      y={(from.y + to.y) / 2 + 10}
                      fontSize="9"
                      fill="hsl(215, 16%, 47%)"
                      textAnchor="middle"
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}
              {pathwayNodes.map((node) => {
                const isEnd = node.id === "remission" || node.id === "recurrence" || node.id === "palliative";
                const isNeg = node.id === "recurrence" || node.id === "palliative";
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width={100}
                      height={30}
                      rx={6}
                      fill={isNeg ? "hsl(0, 72%, 95%)" : isEnd ? "hsl(152, 60%, 93%)" : "hsl(220, 70%, 95%)"}
                      stroke={isNeg ? "hsl(0, 72%, 70%)" : isEnd ? "hsl(152, 60%, 55%)" : "hsl(220, 70%, 70%)"}
                      strokeWidth={1.5}
                    />
                    <text
                      x={node.x + 50}
                      y={node.y + 19}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="hsl(220, 30%, 20%)"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex gap-4 mt-3 text-[10px] text-muted-foreground justify-center">
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-destructive/60 inline-block rounded" /> High recurrence path</span>
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-border inline-block rounded" /> Standard path</span>
          </div>
        </div>
      </div>

      <InsightBox>
        <p><strong>Recurrence model</strong> achieves AUC-ROC of <strong>0.89</strong>. Cancer stage and treatment type are the strongest predictors. The pathway graph reveals that <strong>Surgery → Remission</strong> is the most common path (40%), while <strong>Chemotherapy → Recurrence → Palliative</strong> represents the highest-risk trajectory (30%). Future extensions: Kaplan-Meier survival curves, Cox proportional hazards, and real-time pathway updates from EHR data.</p>
      </InsightBox>
    </div>
  );
};

export default RecurrencePathways;

import { motion } from "framer-motion";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import InsightBox from "@/components/InsightBox";
import { clusterData, clusterProfiles } from "@/lib/mockData";

const CLUSTER_COLORS = ["hsl(175, 65%, 38%)", "hsl(220, 70%, 50%)", "hsl(38, 92%, 50%)", "hsl(280, 60%, 55%)"];

const Segmentation = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="module-header">Patient Segmentation</h1>
        <p className="module-description">Week 6 — PCA + K-Means clustering for personalized pathways</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="metric-card">
          <h3 className="text-sm font-semibold mb-4">2D Cluster Visualization (PCA Components)</h3>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="x" name="PC1" tick={{ fontSize: 11 }} label={{ value: "PC1", position: "bottom", fontSize: 11 }} />
              <YAxis dataKey="y" name="PC2" tick={{ fontSize: 11 }} label={{ value: "PC2", angle: -90, position: "left", fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '8px' }} formatter={(val: number) => val.toFixed(2)} />
              <Scatter data={clusterData} name="Patients">
                {clusterData.map((entry, i) => (
                  <Cell key={i} fill={CLUSTER_COLORS[entry.cluster]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3 justify-center">
            {clusterProfiles.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: CLUSTER_COLORS[i] }} />
                {c.label}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {clusterProfiles.map((profile, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="metric-card"
            >
              <div className="flex items-start gap-3">
                <div className="w-4 h-4 rounded-full mt-0.5 flex-shrink-0" style={{ backgroundColor: CLUSTER_COLORS[i] }} />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold">{profile.label}</h4>
                  <div className="flex gap-4 mt-1.5 text-xs text-muted-foreground">
                    <span>Avg Age: <strong className="text-foreground">{profile.avgAge}</strong></span>
                    <span>Smokers: <strong className="text-foreground">{profile.smokers}</strong></span>
                    <span>BMI: <strong className="text-foreground">{profile.avgBMI}</strong></span>
                    <span>Type: <strong className="text-foreground">{profile.dominantType}</strong></span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{profile.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <InsightBox>
        <p>K-Means (k=4) with PCA dimensionality reduction reveals four distinct patient cohorts. <strong>Cluster 0 (Young Low-Risk)</strong> patients benefit most from targeted therapies, while <strong>Cluster 2 (Elderly High-Risk)</strong> requires palliative planning. Silhouette score: 0.68. Consider DBSCAN for non-spherical clusters or hierarchical clustering for finer subgroup identification.</p>
      </InsightBox>
    </div>
  );
};

export default Segmentation;

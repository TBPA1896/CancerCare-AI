// Cancer Epidemiology Data
export const epidemiologyData = {
  incidenceByAge: [
    { age: '0-14', male: 12, female: 10 },
    { age: '15-29', male: 18, female: 22 },
    { age: '30-44', male: 45, female: 68 },
    { age: '45-59', male: 180, female: 210 },
    { age: '60-74', male: 420, female: 350 },
    { age: '75+', male: 510, female: 380 },
  ],
  mortalityByRegion: [
    { region: 'North America', rate: 152 },
    { region: 'Europe', rate: 168 },
    { region: 'South Asia', rate: 98 },
    { region: 'East Asia', rate: 175 },
    { region: 'Africa', rate: 85 },
    { region: 'Latin America', rate: 112 },
  ],
  cancerTypes: [
    { type: 'Lung', cases: 2206771, deaths: 1796144 },
    { type: 'Breast', cases: 2261419, deaths: 684996 },
    { type: 'Colorectal', cases: 1931590, deaths: 935173 },
    { type: 'Prostate', cases: 1414259, deaths: 375304 },
    { type: 'Stomach', cases: 1089103, deaths: 768793 },
    { type: 'Liver', cases: 905677, deaths: 830180 },
  ],
  lifestyleFactors: [
    { factor: 'Smoking', riskIncrease: 25 },
    { factor: 'Obesity', riskIncrease: 15 },
    { factor: 'Alcohol', riskIncrease: 12 },
    { factor: 'Sedentary', riskIncrease: 10 },
    { factor: 'Poor Diet', riskIncrease: 8 },
    { factor: 'UV Exposure', riskIncrease: 6 },
  ],
};

// Patient records
export const samplePatients = [
  { id: 1, name: 'Patient A-1042', age: 62, gender: 'Male', smoking: true, bmi: 28.5, cancerType: 'Lung', stage: 'III', treatment: 'Chemotherapy', survivalMonths: 18, recurrence: true },
  { id: 2, name: 'Patient B-2187', age: 45, gender: 'Female', smoking: false, bmi: 24.1, cancerType: 'Breast', stage: 'II', treatment: 'Surgery + Radiation', survivalMonths: 48, recurrence: false },
  { id: 3, name: 'Patient C-3301', age: 71, gender: 'Male', smoking: true, bmi: 31.2, cancerType: 'Colorectal', stage: 'IV', treatment: 'Chemotherapy + Surgery', survivalMonths: 12, recurrence: true },
  { id: 4, name: 'Patient D-4456', age: 55, gender: 'Female', smoking: false, bmi: 22.8, cancerType: 'Breast', stage: 'I', treatment: 'Surgery', survivalMonths: 72, recurrence: false },
  { id: 5, name: 'Patient E-5523', age: 68, gender: 'Male', smoking: false, bmi: 26.3, cancerType: 'Prostate', stage: 'II', treatment: 'Radiation', survivalMonths: 60, recurrence: false },
  { id: 6, name: 'Patient F-6612', age: 50, gender: 'Female', smoking: true, bmi: 29.7, cancerType: 'Lung', stage: 'III', treatment: 'Chemotherapy + Immunotherapy', survivalMonths: 24, recurrence: true },
  { id: 7, name: 'Patient G-7789', age: 73, gender: 'Male', smoking: true, bmi: 27.1, cancerType: 'Stomach', stage: 'III', treatment: 'Surgery + Chemotherapy', survivalMonths: 15, recurrence: true },
  { id: 8, name: 'Patient H-8834', age: 38, gender: 'Female', smoking: false, bmi: 21.5, cancerType: 'Breast', stage: 'I', treatment: 'Surgery + Hormone Therapy', survivalMonths: 84, recurrence: false },
];

// Model performance metrics
export const modelMetrics = {
  riskPrediction: {
    logisticRegression: { accuracy: 0.87, precision: 0.85, recall: 0.89, f1: 0.87, auc: 0.92 },
    decisionTree: { accuracy: 0.83, precision: 0.81, recall: 0.85, f1: 0.83, auc: 0.88 },
  },
  cancerType: {
    randomForest: { accuracy: 0.82, weightedF1: 0.80, macroF1: 0.76 },
    xgboost: { accuracy: 0.86, weightedF1: 0.85, macroF1: 0.81 },
  },
  survival: {
    mae: 5.2,
    r2: 0.78,
    rmse: 7.1,
  },
  recurrence: {
    accuracy: 0.84,
    auc: 0.89,
    precision: 0.82,
    recall: 0.86,
  },
  confusionMatrix: [
    [45, 3, 2, 1, 0],
    [4, 38, 5, 2, 1],
    [1, 3, 42, 3, 1],
    [2, 1, 4, 35, 3],
    [0, 2, 1, 2, 30],
  ],
};

// Segmentation clusters
export const clusterData = [
  { id: 0, x: 2.1, y: 3.4, cluster: 0 }, { id: 1, x: 2.5, y: 2.8, cluster: 0 }, { id: 2, x: 1.8, y: 3.1, cluster: 0 },
  { id: 3, x: 2.3, y: 3.7, cluster: 0 }, { id: 4, x: 1.9, y: 2.5, cluster: 0 }, { id: 5, x: 2.7, y: 3.0, cluster: 0 },
  { id: 6, x: -1.5, y: 1.2, cluster: 1 }, { id: 7, x: -2.0, y: 0.8, cluster: 1 }, { id: 8, x: -1.2, y: 1.5, cluster: 1 },
  { id: 9, x: -1.8, y: 0.5, cluster: 1 }, { id: 10, x: -1.6, y: 1.8, cluster: 1 }, { id: 11, x: -2.2, y: 1.0, cluster: 1 },
  { id: 12, x: 0.5, y: -2.0, cluster: 2 }, { id: 13, x: 0.2, y: -1.5, cluster: 2 }, { id: 14, x: 0.8, y: -2.3, cluster: 2 },
  { id: 15, x: 0.1, y: -1.8, cluster: 2 }, { id: 16, x: 0.6, y: -2.5, cluster: 2 }, { id: 17, x: 0.3, y: -1.2, cluster: 2 },
  { id: 18, x: -3.0, y: -1.5, cluster: 3 }, { id: 19, x: -2.8, y: -2.0, cluster: 3 }, { id: 20, x: -3.2, y: -1.2, cluster: 3 },
  { id: 21, x: -2.5, y: -1.8, cluster: 3 }, { id: 22, x: -3.5, y: -1.0, cluster: 3 },
];

export const clusterProfiles = [
  { cluster: 0, label: 'Young Low-Risk', avgAge: 42, smokers: '15%', avgBMI: 23.1, dominantType: 'Breast', description: 'Younger patients with minimal lifestyle risk factors. Respond well to targeted therapies with high survival rates.' },
  { cluster: 1, label: 'Middle-Aged Moderate', avgAge: 56, smokers: '35%', avgBMI: 27.4, dominantType: 'Colorectal', description: 'Middle-aged patients with moderate risk profiles. Benefit from combined surgical and chemotherapy approaches.' },
  { cluster: 2, label: 'Elderly High-Risk', avgAge: 70, smokers: '55%', avgBMI: 29.8, dominantType: 'Lung', description: 'Older patients with significant comorbidities. Require palliative care planning and less aggressive treatment protocols.' },
  { cluster: 3, label: 'Complex Cases', avgAge: 63, smokers: '45%', avgBMI: 31.2, dominantType: 'Stomach', description: 'Patients with multi-system involvement. Need multidisciplinary team coordination and personalized treatment pathways.' },
];

// Treatment pathway graph data
export const pathwayNodes = [
  { id: 'diagnosis', label: 'Diagnosis', x: 50, y: 200 },
  { id: 'surgery', label: 'Surgery', x: 200, y: 100 },
  { id: 'chemo', label: 'Chemotherapy', x: 200, y: 300 },
  { id: 'radiation', label: 'Radiation', x: 350, y: 100 },
  { id: 'immuno', label: 'Immunotherapy', x: 350, y: 300 },
  { id: 'remission', label: 'Remission', x: 500, y: 150 },
  { id: 'recurrence', label: 'Recurrence', x: 500, y: 300 },
  { id: 'palliative', label: 'Palliative', x: 650, y: 300 },
];

export const pathwayEdges = [
  { from: 'diagnosis', to: 'surgery', weight: 45, label: '45%' },
  { from: 'diagnosis', to: 'chemo', weight: 35, label: '35%' },
  { from: 'diagnosis', to: 'radiation', weight: 20, label: '20%' },
  { from: 'surgery', to: 'chemo', weight: 30, label: '30%' },
  { from: 'surgery', to: 'remission', weight: 40, label: '40%' },
  { from: 'chemo', to: 'radiation', weight: 25, label: '25%' },
  { from: 'chemo', to: 'remission', weight: 35, label: '35%' },
  { from: 'chemo', to: 'immuno', weight: 15, label: '15%' },
  { from: 'radiation', to: 'remission', weight: 50, label: '50%' },
  { from: 'immuno', to: 'remission', weight: 45, label: '45%' },
  { from: 'remission', to: 'recurrence', weight: 25, label: '25%' },
  { from: 'recurrence', to: 'chemo', weight: 40, label: '40%' },
  { from: 'recurrence', to: 'palliative', weight: 30, label: '30%' },
];

// Feature importance for recurrence
export const featureImportance = [
  { feature: 'Cancer Stage', importance: 0.28 },
  { feature: 'Treatment Type', importance: 0.22 },
  { feature: 'Age at Diagnosis', importance: 0.15 },
  { feature: 'Tumor Size', importance: 0.12 },
  { feature: 'Lymph Nodes', importance: 0.10 },
  { feature: 'BMI', importance: 0.07 },
  { feature: 'Smoking Status', importance: 0.06 },
];

// Dashboard summary stats
export const dashboardStats = {
  totalPatients: 2847,
  modelsDeployed: 6,
  avgAccuracy: 85.2,
  activeStudies: 12,
};

export const dashboardData = {
  dataset: {
    totalRows: 5110,
    totalFeatures: 10,
    strokeCount: 249,
    noStrokeCount: 4861,
    strokeRate: 4.87,
    missingBmi: 201,
    avgAge: 43.23,
    avgGlucose: 106.15,
    avgBmi: 28.89,
    medianBmi: 28.1,
  },

  targetDistribution: [
    { name: "Tidak Stroke", value: 4861, percentage: 95.13 },
    { name: "Stroke", value: 249, percentage: 4.87 },
  ],

  strokeByAgeGroup: [
    { name: "0-20", jumlahData: 1025, stroke: 2, tidakStroke: 1023, strokeRate: 0.2 },
    { name: "21-40", jumlahData: 1219, stroke: 6, tidakStroke: 1213, strokeRate: 0.49 },
    { name: "41-60", jumlahData: 1562, stroke: 64, tidakStroke: 1498, strokeRate: 4.1 },
    { name: "61-80", jumlahData: 1188, stroke: 154, tidakStroke: 1034, strokeRate: 12.96 },
    { name: "80+", jumlahData: 116, stroke: 23, tidakStroke: 93, strokeRate: 19.83 },
  ],

  strokeByHypertension: [
    { name: "Tidak Hipertensi", jumlahData: 4612, stroke: 183, tidakStroke: 4429, strokeRate: 3.97 },
    { name: "Hipertensi", jumlahData: 498, stroke: 66, tidakStroke: 432, strokeRate: 13.25 },
  ],

  strokeByHeartDisease: [
    { name: "Tidak Punya Penyakit Jantung", jumlahData: 4834, stroke: 202, tidakStroke: 4632, strokeRate: 4.18 },
    { name: "Punya Penyakit Jantung", jumlahData: 276, stroke: 47, tidakStroke: 229, strokeRate: 17.03 },
  ],

  strokeBySmoking: [
    { name: "Tidak Diketahui", jumlahData: 1544, stroke: 47, tidakStroke: 1497, strokeRate: 3.04 },
    { name: "Pernah Merokok", jumlahData: 885, stroke: 70, tidakStroke: 815, strokeRate: 7.91 },
    { name: "Tidak Pernah Merokok", jumlahData: 1892, stroke: 90, tidakStroke: 1802, strokeRate: 4.76 },
    { name: "Masih Merokok", jumlahData: 789, stroke: 42, tidakStroke: 747, strokeRate: 5.32 },
  ],

  strokeByWorkType: [
    { name: "Pegawai Pemerintah", jumlahData: 657, stroke: 33, tidakStroke: 624, strokeRate: 5.02 },
    { name: "Belum Pernah Bekerja", jumlahData: 22, stroke: 0, tidakStroke: 22, strokeRate: 0 },
    { name: "Swasta", jumlahData: 2925, stroke: 149, tidakStroke: 2776, strokeRate: 5.09 },
    { name: "Wiraswasta", jumlahData: 819, stroke: 65, tidakStroke: 754, strokeRate: 7.94 },
    { name: "Anak-anak", jumlahData: 687, stroke: 2, tidakStroke: 685, strokeRate: 0.29 },
  ],

  strokeByResidence: [
    { name: "Perdesaan", jumlahData: 2514, stroke: 114, tidakStroke: 2400, strokeRate: 4.53 },
    { name: "Perkotaan", jumlahData: 2596, stroke: 135, tidakStroke: 2461, strokeRate: 5.2 },
  ],

  strokeByGlucoseGroup: [
    { name: "Rendah/Normal", jumlahData: 2405, stroke: 89, tidakStroke: 2316, strokeRate: 3.7 },
    { name: "Cukup Tinggi", jumlahData: 1884, stroke: 67, tidakStroke: 1817, strokeRate: 3.56 },
    { name: "Tinggi", jumlahData: 387, stroke: 37, tidakStroke: 350, strokeRate: 9.56 },
    { name: "Sangat Tinggi", jumlahData: 434, stroke: 56, tidakStroke: 378, strokeRate: 12.9 },
  ],

  strokeByBmiGroup: [
    { name: "Underweight", jumlahData: 349, stroke: 1, tidakStroke: 348, strokeRate: 0.29 },
    { name: "Normal", jumlahData: 1258, stroke: 37, tidakStroke: 1221, strokeRate: 2.94 },
    { name: "Overweight", jumlahData: 1610, stroke: 115, tidakStroke: 1495, strokeRate: 7.14 },
    { name: "Obesitas", jumlahData: 1893, stroke: 96, tidakStroke: 1797, strokeRate: 5.07 },
  ],

  modelComparison: [
    {
      model: "Baseline - Selalu Tidak Stroke",
      accuracy: 95.11,
      precision: 0,
      recall: 0,
      f1: 0,
      f2: 0,
      rocAuc: 50,
      prAuc: 4.89,
      confusionMatrix: [
        [972, 0],
        [50, 0],
      ],
    },
    {
      model: "Logistic Regression",
      accuracy: 74.56,
      precision: 13.79,
      recall: 80,
      f1: 23.53,
      f2: 40.82,
      rocAuc: 84.37,
      prAuc: 26.82,
      confusionMatrix: [
        [722, 250],
        [10, 40],
      ],
    },
    {
      model: "Naive Bayes",
      accuracy: 23.29,
      precision: 5.89,
      recall: 98,
      f1: 11.11,
      f2: 23.74,
      rocAuc: 78.47,
      prAuc: 17.02,
      confusionMatrix: [
        [189, 783],
        [1, 49],
      ],
    },
  ],

  kmeans: {
    nClusters: 2,
    silhouetteScore: 0.2157,
    pcaVariance: [30.74, 15.09],

    clusterProfile: [
      {
        cluster: "Cluster 0",
        jumlahData: 1516,
        rataRataUsia: 16.18,
        rataRataGlukosa: 93.17,
        rataRataBMI: 23.12,
        persentaseStroke: 0.2,
        hipertensiRate: 0.33,
        heartDiseaseRate: 0.13,
      },
      {
        cluster: "Cluster 1",
        jumlahData: 3594,
        rataRataUsia: 54.63,
        rataRataGlukosa: 111.62,
        rataRataBMI: 31.38,
        persentaseStroke: 6.84,
        hipertensiRate: 13.72,
        heartDiseaseRate: 7.62,
      },
    ],

    clusterScatter: [
      {
        name: "Cluster 0",
        data: [
          { x: -1.881, y: -0.046 },
          { x: -0.267, y: 0.423 },
          { x: -1.397, y: -0.034 },
          { x: -1.267, y: 0.352 },
          { x: -0.642, y: -0.254 },
          { x: -1.656, y: 0.919 },
          { x: -2.344, y: 0.833 },
          { x: -1.175, y: -0.018 },
          { x: -0.704, y: 0.083 },
          { x: -2.441, y: 0.453 },
          { x: -1.747, y: 0.032 },
          { x: -1.367, y: -0.385 },
          { x: -1.576, y: 0.414 },
          { x: -2.027, y: 0.142 },
          { x: -1.281, y: 0.715 },
          { x: -2.932, y: 0.087 },
          { x: -0.938, y: -0.461 },
          { x: -1.446, y: 0.324 },
        ],
      },
      {
        name: "Cluster 1",
        data: [
          { x: 2.125, y: 1.738 },
          { x: -0.273, y: -1.09 },
          { x: 0.142, y: -0.849 },
          { x: 0.379, y: -0.287 },
          { x: -0.208, y: 0.391 },
          { x: 0.696, y: -0.436 },
          { x: 3.266, y: 1.474 },
          { x: 0.125, y: -1 },
          { x: -0.101, y: 0.035 },
          { x: 1.792, y: 2.057 },
          { x: 2.151, y: 1.228 },
          { x: -0.507, y: -0.811 },
          { x: -0.031, y: -0.029 },
          { x: -0.381, y: -0.185 },
          { x: 0.4, y: -0.424 },
          { x: 0.218, y: -0.262 },
          { x: 0.199, y: 0.303 },
          { x: -0.35, y: -0.006 },
        ],
      },
    ],

    kScores: [
      { k: 2, inertia: 23624.36, silhouette: 0.2188 },
      { k: 3, inertia: 20175.45, silhouette: 0.228 },
      { k: 4, inertia: 18103.11, silhouette: 0.236 },
      { k: 5, inertia: 16457.2, silhouette: 0.243 },
    ],
  },

  featureImportance: [
    { feature: "age", coefficient: 1.8824, impact: "Meningkatkan risiko" },
    { feature: "work_type_children", coefficient: 0.6781, impact: "Meningkatkan risiko" },
    { feature: "hypertension", coefficient: 0.5893, impact: "Meningkatkan risiko" },
    { feature: "work_type_Self-employed", coefficient: -0.4756, impact: "Menurunkan risiko" },
    { feature: "smoking_status_never smoked", coefficient: -0.332, impact: "Menurunkan risiko" },
    { feature: "work_type_Govt_job", coefficient: -0.2576, impact: "Menurunkan risiko" },
    { feature: "ever_married_Yes", coefficient: -0.251, impact: "Menurunkan risiko" },
    { feature: "Residence_type_Rural", coefficient: -0.2439, impact: "Menurunkan risiko" },
    { feature: "work_type_Private", coefficient: -0.2356, impact: "Menurunkan risiko" },
    { feature: "gender_Male", coefficient: -0.2288, impact: "Menurunkan risiko" },
    { feature: "heart_disease", coefficient: 0.2238, impact: "Meningkatkan risiko" },
    { feature: "avg_glucose_level", coefficient: 0.2002, impact: "Meningkatkan risiko" },
  ],

  demoPredictions: [
    {
      name: "Risiko Rendah",
      strokeProbability: 4.48,
      noStrokeProbability: 95.52,
      label: "Risiko Stroke Rendah",
    },
    {
      name: "Risiko Sedang",
      strokeProbability: 55.87,
      noStrokeProbability: 44.13,
      label: "Risiko Stroke Tinggi",
    },
    {
      name: "Risiko Tinggi",
      strokeProbability: 94.84,
      noStrokeProbability: 5.16,
      label: "Risiko Stroke Tinggi",
    },
  ],
} as const;
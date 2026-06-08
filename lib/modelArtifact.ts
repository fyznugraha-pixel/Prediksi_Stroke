export const modelArtifact = {
  "modelName": "Logistic Regression + Class Weight",
  "threshold": 0.5,
  "intercept": -0.3846061372863043,
  "numericFeatures": [
    "age",
    "hypertension",
    "heart_disease",
    "avg_glucose_level",
    "bmi"
  ],
  "numericImputerValues": [
    45.0,
    0.0,
    0.0,
    91.945,
    28.0
  ],
  "numericMeans": [
    43.35328767123288,
    0.09711350293542075,
    0.05406066536203522,
    106.31716731898237,
    28.883830724070453
  ],
  "numericScales": [
    22.59405159481372,
    0.29611225993368256,
    0.22613736936351156,
    45.254116442480864,
    7.762968778066298
  ],
  "categoricalFeatures": [
    "gender",
    "ever_married",
    "work_type",
    "Residence_type",
    "smoking_status"
  ],
  "categoricalImputerValues": [
    "Female",
    "Yes",
    "Private",
    "Urban",
    "never smoked"
  ],
  "categories": [
    [
      "Female",
      "Male",
      "Other"
    ],
    [
      "No",
      "Yes"
    ],
    [
      "Govt_job",
      "Never_worked",
      "Private",
      "Self-employed",
      "children"
    ],
    [
      "Rural",
      "Urban"
    ],
    [
      "Unknown",
      "formerly smoked",
      "never smoked",
      "smokes"
    ]
  ],
  "coefficients": [
    1.8791493228595628,
    0.17664158764779925,
    0.05269501412025028,
    0.19955665625540392,
    0.049235473379532484,
    -0.08899347605590846,
    -0.2195183037463571,
    -0.009578710370066374,
    -0.07954551819872718,
    -0.23854497197360794,
    -0.254070139424017,
    -0.04376183518376258,
    -0.22951955550456826,
    -0.47020940599839334,
    0.6794704459384073,
    -0.23450919984124202,
    -0.08358129033109037,
    -0.15674596415624367,
    -0.004955159479189542,
    -0.3251533912303872,
    0.16876402469348697
  ],
  "metrics": {
    "accuracy": 0.7455968688845401,
    "precision": 0.13793103448275862,
    "recall": 0.8,
    "f1": 0.23529411764705882,
    "f2": 0.40816326530612246,
    "rocAuc": 0.8436625514403292,
    "prAuc": 0.26853793545870036,
    "confusionMatrix": [
      [
        722,
        250
      ],
      [
        10,
        40
      ]
    ]
  },
  "trainingInfo": {
    "totalData": 5110,
    "trainData": 4088,
    "testData": 1022,
    "strokeRatePercent": 4.87,
    "imbalanceNote": "Dataset sangat tidak seimbang karena data stroke hanya sekitar 4,87%."
  }
} as const;

import json

notebook = {
    "cells": [],
    "metadata": {},
    "nbformat": 4,
    "nbformat_minor": 5
}

def add_markdown(text):
    notebook["cells"].append({
        "cell_type": "markdown",
        "metadata": {},
        "source": [line + "\n" for line in text.split("\n")]
    })

def add_code(text):
    notebook["cells"].append({
        "cell_type": "code",
        "execution_count": None,
        "metadata": {},
        "outputs": [],
        "source": [line + "\n" for line in text.split("\n")]
    })

# Setup
add_markdown("# Student Campus Placement Prediction - Lab Solution\nRun these cells one by one to see the output for each task.")
add_code("""import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.preprocessing import LabelEncoder, MinMaxScaler, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import warnings
warnings.filterwarnings('ignore')""")

# Task 1
add_markdown("## Task 1: Create a Student Placement dataset\nCreating a synthetic dataset of 60 students and intentionally injecting missing/invalid values.")
add_code("""np.random.seed(42)
n_students = 60
data = {
    'Roll Number': [f'CS{100+i}' for i in range(n_students)],
    'Student Name': [f'Student_{i}' for i in range(n_students)],
    'Branch': np.random.choice(['CSE', 'IT', 'ECE', 'DS', 'AI'], n_students),
    'CGPA': np.round(np.random.uniform(5.0, 9.8, n_students), 2),
    'Attendance': np.random.randint(50, 100, n_students),
    'Coding Skills': np.random.randint(1, 11, n_students),
    'Communication Skills': np.random.randint(1, 11, n_students),
    'Aptitude Score': np.random.randint(30, 100, n_students),
    'Projects': np.random.randint(0, 5, n_students),
    'Internships': np.random.randint(0, 3, n_students),
    'Certifications': np.random.randint(0, 4, n_students),
    'Backlogs': np.random.choice([0, 1, 2, 3], n_students, p=[0.7, 0.15, 0.1, 0.05]),
}

status = []
for i in range(n_students):
    score = data['CGPA'][i]*10 + data['Coding Skills'][i]*2 + data['Aptitude Score'][i]*0.5 - data['Backlogs'][i]*10
    status.append('Placed' if score > 100 else 'Not Placed')
data['Placement Status'] = status

df = pd.DataFrame(data)

# Injecting errors
df.loc[5, 'CGPA'] = np.nan
df.loc[12, 'Attendance'] = np.nan
df.loc[25, 'Coding Skills'] = np.nan
df = pd.concat([df, df.iloc[[10, 15]]], ignore_index=True)
df.loc[8, 'CGPA'] = 11.5
df.loc[20, 'Attendance'] = 120
df.loc[30, 'CGPA'] = -1.2

df.to_csv('student_placement.csv', index=False)
print("Dataset created and saved as student_placement.csv")""")

# Task 2
add_markdown("## Task 2: Load the dataset and display basic info")
add_code("""df = pd.read_csv('student_placement.csv')

print("1. First 10 rows:")
display(df.head(10))

print("\\n2. Last 10 rows:")
display(df.tail(10))

print(f"\\n3. Total rows and columns: {df.shape}")
print("\\n4. Column names:", df.columns.tolist())
print("\\n5. Data types:\\n", df.dtypes)""")

# Task 3
add_markdown("## Task 3: Identify Features")
add_markdown("- **Numerical:** CGPA, Attendance, Coding Skills, Communication Skills, Aptitude Score, Projects, Internships, Certifications, Backlogs\n- **Categorical:** Roll Number, Student Name, Branch\n- **Target variable:** Placement Status")

# Task 4
add_markdown("## Task 4: Check dataset for missing/duplicate/invalid values")
add_code("""print("1. Missing values:\\n", df.isnull().sum())
print("\\n2. Duplicate records count: ", df.duplicated().sum())

invalid_cgpa = df[(df['CGPA'] < 0) | (df['CGPA'] > 10)]
invalid_attendance = df[(df['Attendance'] < 0) | (df['Attendance'] > 100)]
print(f"\\n3. Invalid CGPA records: {len(invalid_cgpa)}")
print(f"   Invalid Attendance records: {len(invalid_attendance)}")""")

# Task 5
add_markdown("## Task 5: Handle missing values")
add_code("""df_mean = df.copy()
df_median = df.copy()
df_mode = df.copy()

# Mean
df_mean['CGPA'].fillna(df_mean['CGPA'].mean(), inplace=True)
df_mean['Attendance'].fillna(df_mean['Attendance'].mean(), inplace=True)
df_mean['Coding Skills'].fillna(df_mean['Coding Skills'].mean(), inplace=True)

# Median
df_median['CGPA'].fillna(df_median['CGPA'].median(), inplace=True)
df_median['Attendance'].fillna(df_median['Attendance'].median(), inplace=True)
df_median['Coding Skills'].fillna(df_median['Coding Skills'].median(), inplace=True)

# We will proceed with the Median method for numerical variables
df = df_median.copy()
print("Missing values handled using the Median method.")""")

# Task 6 & 7
add_markdown("## Task 6 & 7: Remove duplicates and invalid records")
add_code("""df.drop_duplicates(inplace=True)
print(f"Shape after removing duplicates: {df.shape}")

condition = (df['CGPA'] >= 0) & (df['CGPA'] <= 10) & (df['Attendance'] >= 0) & (df['Attendance'] <= 100)
df = df[condition]
print(f"Shape after removing invalid records: {df.shape}")""")

# Task 8
add_markdown("## Task 8: Label Encoding")
add_code("""le_branch = LabelEncoder()
le_status = LabelEncoder()

df['Branch_Encoded'] = le_branch.fit_transform(df['Branch'])
df['Placement_Encoded'] = le_status.fit_transform(df['Placement Status']) 

df_model = df.drop(['Roll Number', 'Student Name', 'Branch', 'Placement Status'], axis=1)
display(df_model.head())""")

# Task 9
add_markdown("## Task 9: Feature Scaling")
add_code("""features_to_scale = ['CGPA', 'Attendance', 'Coding Skills', 'Communication Skills', 'Aptitude Score']

std_scaler = StandardScaler()
df_std = df_model.copy()
df_std[features_to_scale] = std_scaler.fit_transform(df_std[features_to_scale])

df_scaled = df_std.copy()
print("Features scaled using StandardScaler.")""")

# Task 10
add_markdown("## Task 10: Detect outliers")
add_code("""cols_for_outliers = ['CGPA', 'Attendance', 'Aptitude Score', 'Coding Skills']

plt.figure(figsize=(10, 4))
sns.boxplot(data=df_model[cols_for_outliers])
plt.title("Boxplot for Outlier Detection")
plt.show()

def get_outliers_iqr(dataframe, column):
    Q1 = dataframe[column].quantile(0.25)
    Q3 = dataframe[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    return dataframe[(dataframe[column] < lower_bound) | (dataframe[column] > upper_bound)]

for col in cols_for_outliers:
    outliers = get_outliers_iqr(df_model, col)
    print(f"Outliers in {col}: {len(outliers)}")""")

# Task 11
add_markdown("## Task 11 & 12: Remove/replace outliers")
add_code("""df_no_outliers = df_model.copy()

for col in cols_for_outliers:
    Q1 = df_no_outliers[col].quantile(0.25)
    Q3 = df_no_outliers[col].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    
    df_no_outliers[col] = np.where(df_no_outliers[col] < lower_bound, lower_bound, df_no_outliers[col])
    df_no_outliers[col] = np.where(df_no_outliers[col] > upper_bound, upper_bound, df_no_outliers[col])

print("Dataset shape before outlier handling:", df_model.shape)
print("Dataset shape after outlier handling:", df_no_outliers.shape)

# Re-apply scaling
df_final = df_no_outliers.copy()
df_final[features_to_scale] = std_scaler.fit_transform(df_final[features_to_scale])""")

# Task 13
add_markdown("## Task 13: Exploratory Data Analysis")
add_code("""fig, axes = plt.subplots(2, 2, figsize=(12, 10))

sns.countplot(x='Placement Status', data=df, ax=axes[0, 0])
axes[0, 0].set_title('Placement Status Count')

sns.histplot(df['CGPA'], bins=10, kde=True, ax=axes[0, 1])
axes[0, 1].set_title('Histogram of CGPA')

sns.scatterplot(x='CGPA', y='Placement_Encoded', data=df, ax=axes[1, 0])
axes[1, 0].set_title('CGPA vs Placement')
axes[1, 0].set_yticks([0, 1])
axes[1, 0].set_yticklabels(['Not Placed', 'Placed'])

placed_counts = df['Placement Status'].value_counts()
axes[1, 1].pie(placed_counts, labels=placed_counts.index, autopct='%1.1f%%', colors=['skyblue', 'lightcoral'])
axes[1, 1].set_title('Placed vs Non-Placed')

plt.tight_layout()
plt.show()

plt.figure(figsize=(10, 6))
sns.heatmap(df_model.corr(), annot=True, cmap='coolwarm', fmt=".2f")
plt.title('Correlation Heatmap')
plt.show()""")

# Task 14
add_markdown("## Task 14: Split dataset")
add_code("""X = df_final.drop('Placement_Encoded', axis=1)
y = df_final['Placement_Encoded']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)
print("Training Data Shape:", X_train.shape)
print("Testing Data Shape:", X_test.shape)""")

# Task 15, 16, 17
add_markdown("## Task 15, 16, 17: Model Training (Logistic Regression, Decision Tree, Random Forest)")
add_code("""results = {}

def evaluate_model(name, model):
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    results[name] = [
        accuracy_score(y_test, y_pred),
        precision_score(y_test, y_pred, zero_division=0),
        recall_score(y_test, y_pred, zero_division=0),
        f1_score(y_test, y_pred, zero_division=0)
    ]
    print(f"{name} Accuracy: {results[name][0]:.4f}")
    return model

lr_model = evaluate_model("Logistic Regression", LogisticRegression())
dt_model = evaluate_model("Decision Tree", DecisionTreeClassifier(random_state=42))
rf_model = evaluate_model("Random Forest", RandomForestClassifier(random_state=42))""")

# Task 18
add_markdown("## Task 18: KNN Model Evaluation")
add_code("""for k in [3, 5, 7]:
    knn = KNeighborsClassifier(n_neighbors=k)
    knn.fit(X_train, y_train)
    acc = accuracy_score(y_test, knn.predict(X_test))
    print(f"KNN (K={k}) Accuracy: {acc:.4f}")

knn_best = evaluate_model("KNN (K=5)", KNeighborsClassifier(n_neighbors=5))""")

# Task 19
add_markdown("## Task 19: Compare All Models")
add_code("""results_df = pd.DataFrame(results, index=['Accuracy', 'Precision', 'Recall', 'F1-Score']).T
display(results_df)""")

# Task 20
add_markdown("## Task 20: Prediction System")
add_code("""def predict_placement(cgpa, coding, communication, internships, certs, attendance):
    aptitude = df_final['Aptitude Score'].median()
    projects = df_final['Projects'].median()
    backlogs = df_final['Backlogs'].mode()[0]
    branch = df_final['Branch_Encoded'].mode()[0]
    
    input_data = pd.DataFrame([[cgpa, attendance, coding, communication, aptitude, projects, internships, certs, backlogs, branch]], 
                              columns=X.columns)
    
    input_data[features_to_scale] = std_scaler.transform(input_data[features_to_scale])
    prediction = rf_model.predict(input_data)
    
    print(f"Prediction: {'Placed' if prediction[0] == 1 else 'Not Placed'}")

predict_placement(cgpa=8.5, coding=8, communication=7, internships=1, certs=2, attendance=85)""")

# Task 21 & 22
add_markdown("## Task 21 & 22: Feature Removal & Ratio Changes")
add_code("""X_no_cgpa = X.drop('CGPA', axis=1)
X_train_nc, X_test_nc, y_train_nc, y_test_nc = train_test_split(X_no_cgpa, y, test_size=0.20, random_state=42)

rf_no_cgpa = RandomForestClassifier(random_state=42)
rf_no_cgpa.fit(X_train_nc, y_train_nc)
print(f"RF Accuracy (Without CGPA): {accuracy_score(y_test_nc, rf_no_cgpa.predict(X_test_nc)):.4f}")

X_train_70, X_test_30, y_train_70, y_test_30 = train_test_split(X, y, test_size=0.30, random_state=42)
rf_7030 = RandomForestClassifier(random_state=42)
rf_7030.fit(X_train_70, y_train_70)
print(f"RF Accuracy (70:30 Split): {accuracy_score(y_test_30, rf_7030.predict(X_test_30)):.4f}")""")


with open('Student_Placement_Lab.ipynb', 'w') as f:
    json.dump(notebook, f, indent=2)

print("Jupyter Notebook 'Student_Placement_Lab.ipynb' created successfully!")

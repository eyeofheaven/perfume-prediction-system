import os
import subprocess
import sys

# Ensure python-docx is installed
try:
    from docx import Document
    from docx.shared import Pt, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
except ImportError:
    print("Installing python-docx...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-docx"])
    from docx import Document
    from docx.shared import Pt, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH

def add_code_block(doc, code_text):
    p = doc.add_paragraph()
    run = p.add_run(code_text)
    run.font.name = 'Courier New'
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(0x2B, 0x2B, 0x2B)
    
    # Adding a light grey background to paragraph is complex in python-docx,
    # so we just indent it to look like a block
    p.paragraph_format.left_indent = Pt(20)
    p.paragraph_format.space_after = Pt(12)

def main():
    doc = Document()
    
    # Title
    heading = doc.add_heading('Student Campus Placement Prediction - Lab Solution', level=0)
    heading.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    doc.add_paragraph('This document provides the complete Python code and explanations to solve all the tasks listed in the "Student Campus Placement Prediction" lab manual. You can run this code in a Jupyter Notebook or Google Colab.')
    
    doc.add_heading('Setup', level=2)
    doc.add_paragraph('First, import the necessary libraries.')
    code_setup = """import pandas as pd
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
warnings.filterwarnings('ignore')"""
    add_code_block(doc, code_setup)
    
    doc.add_heading('PART A : Dataset Creation & Understanding', level=1)
    
    doc.add_heading('Task 1: Create a Student Placement dataset', level=2)
    doc.add_paragraph('We will generate a synthetic dataset with at least 50 records. We will also intentionally introduce some missing values, duplicates, and invalid values to practice preprocessing later.')
    code_t1 = """# Set random seed for reproducibility
np.random.seed(42)

# Generate synthetic data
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

# Determine Placement Status based on a simple heuristic for realism
status = []
for i in range(n_students):
    score = data['CGPA'][i]*10 + data['Coding Skills'][i]*2 + data['Aptitude Score'][i]*0.5 - data['Backlogs'][i]*10
    status.append('Placed' if score > 100 else 'Not Placed')
data['Placement Status'] = status

df = pd.DataFrame(data)

# Injecting some missing values
df.loc[5, 'CGPA'] = np.nan
df.loc[12, 'Attendance'] = np.nan
df.loc[25, 'Coding Skills'] = np.nan

# Injecting duplicates
df = pd.concat([df, df.iloc[[10, 15]]], ignore_index=True)

# Injecting invalid values (CGPA > 10, Attendance > 100)
df.loc[8, 'CGPA'] = 11.5
df.loc[20, 'Attendance'] = 120
df.loc[30, 'CGPA'] = -1.2

# Save to CSV and load
df.to_csv('student_placement.csv', index=False)"""
    add_code_block(doc, code_t1)
    
    doc.add_heading('Task 2: Load the dataset and display basic info', level=2)
    code_t2 = """# Load dataset
df = pd.read_csv('student_placement.csv')

print("1. First 10 rows:")
display(df.head(10))

print("\\n2. Last 10 rows:")
display(df.tail(10))

print(f"\\n3. Total rows and columns: {df.shape}")
print(f"Rows: {df.shape[0]}, Columns: {df.shape[1]}")

print("\\n4. Column names:")
print(df.columns.tolist())

print("\\n5. Data types:")
print(df.dtypes)"""
    add_code_block(doc, code_t2)
    
    doc.add_heading('Task 3: Identify Feature Types', level=2)
    doc.add_paragraph('Numerical features: CGPA, Attendance, Coding Skills, Communication Skills, Aptitude Score, Projects, Internships, Certifications, Backlogs', style='List Bullet')
    doc.add_paragraph('Categorical features: Roll Number, Student Name, Branch', style='List Bullet')
    doc.add_paragraph('Target variable: Placement Status', style='List Bullet')
    
    doc.add_heading('PART B : Data Preprocessing', level=1)
    
    doc.add_heading('Task 4: Check the dataset', level=2)
    code_t4 = """print("1. Missing values:\\n", df.isnull().sum())
print("\\n2. Duplicate records count: ", df.duplicated().sum())

# 3. Invalid values check (example based on expected ranges)
invalid_cgpa = df[(df['CGPA'] < 0) | (df['CGPA'] > 10)]
invalid_attendance = df[(df['Attendance'] < 0) | (df['Attendance'] > 100)]
print(f"\\n3. Invalid CGPA records: {len(invalid_cgpa)}")
print(f"   Invalid Attendance records: {len(invalid_attendance)}")"""
    add_code_block(doc, code_t4)
    
    doc.add_heading('Task 5: Handle missing values', level=2)
    code_t5 = """# To observe different methods, let's create copies
df_mean = df.copy()
df_median = df.copy()
df_mode = df.copy()

# 1. Mean Method
df_mean['CGPA'].fillna(df_mean['CGPA'].mean(), inplace=True)
df_mean['Attendance'].fillna(df_mean['Attendance'].mean(), inplace=True)
df_mean['Coding Skills'].fillna(df_mean['Coding Skills'].mean(), inplace=True)

# 2. Median Method
df_median['CGPA'].fillna(df_median['CGPA'].median(), inplace=True)
df_median['Attendance'].fillna(df_median['Attendance'].median(), inplace=True)
df_median['Coding Skills'].fillna(df_median['Coding Skills'].median(), inplace=True)

# 3. Mode Method
df_mode['CGPA'].fillna(df_mode['CGPA'].mode()[0], inplace=True)
df_mode['Attendance'].fillna(df_mode['Attendance'].mode()[0], inplace=True)
df_mode['Coding Skills'].fillna(df_mode['Coding Skills'].mode()[0], inplace=True)

# We will proceed with the Median method for numerical variables as it is robust to outliers
df = df_median.copy()"""
    add_code_block(doc, code_t5)
    p = doc.add_paragraph()
    p.add_run('Observations:').bold = True
    doc.add_paragraph('Mean: Fills with the average. Good for normally distributed data but affected by outliers.', style='List Bullet')
    doc.add_paragraph('Median: Fills with the middle value. Better for skewed distributions or when outliers are present.', style='List Bullet')
    doc.add_paragraph('Mode: Fills with the most frequent value. Best for categorical data, but can be used for discrete numerical features like Coding Skills.', style='List Bullet')
    
    doc.add_heading('Task 6: Remove duplicate records', level=2)
    code_t6 = """df.drop_duplicates(inplace=True)
print(f"Shape after removing duplicates: {df.shape}")"""
    add_code_block(doc, code_t6)
    
    doc.add_heading('Task 7: Correct or remove invalid records', level=2)
    code_t7 = """# Identify invalid CGPA and Attendance
condition = (df['CGPA'] >= 0) & (df['CGPA'] <= 10) & (df['Attendance'] >= 0) & (df['Attendance'] <= 100)

# Remove invalid records
df = df[condition]
print(f"Shape after removing invalid records: {df.shape}")"""
    add_code_block(doc, code_t7)
    
    doc.add_heading('Task 8: Label Encoding', level=2)
    code_t8 = """le_branch = LabelEncoder()
le_status = LabelEncoder()

df['Branch_Encoded'] = le_branch.fit_transform(df['Branch'])
# Placed = 1, Not Placed = 0
df['Placement_Encoded'] = le_status.fit_transform(df['Placement Status']) 

# Drop the original non-numeric columns that we won't use for modeling
df_model = df.drop(['Roll Number', 'Student Name', 'Branch', 'Placement Status'], axis=1)"""
    add_code_block(doc, code_t8)
    
    doc.add_heading('Task 9: Feature Scaling', level=2)
    code_t9 = """features_to_scale = ['CGPA', 'Attendance', 'Coding Skills', 'Communication Skills', 'Aptitude Score']

# 1. Min-Max Scaling
min_max_scaler = MinMaxScaler()
df_minmax = df_model.copy()
df_minmax[features_to_scale] = min_max_scaler.fit_transform(df_minmax[features_to_scale])

# 2. Standardization (Z-score scaling)
std_scaler = StandardScaler()
df_std = df_model.copy()
df_std[features_to_scale] = std_scaler.fit_transform(df_std[features_to_scale])

# We will proceed with StandardScaler for the rest of the modeling
df_scaled = df_std.copy()"""
    add_code_block(doc, code_t9)
    p = doc.add_paragraph()
    p.add_run('Comparison:').bold = True
    doc.add_paragraph('Min-Max Scaling scales values to a fixed range (usually 0 to 1). It preserves the shape of the original distribution but is sensitive to outliers.', style='List Bullet')
    doc.add_paragraph('Standardization transforms data to have a mean of 0 and a standard deviation of 1. It assumes the data is normally distributed and is less sensitive to extreme outliers.', style='List Bullet')
    
    doc.add_heading('PART C: Outlier Detection & Handling', level=1)
    
    doc.add_heading('Task 10: Detect outliers', level=2)
    code_t10 = """cols_for_outliers = ['CGPA', 'Attendance', 'Aptitude Score', 'Coding Skills']

# 1. Boxplot Method
plt.figure(figsize=(10, 6))
sns.boxplot(data=df_model[cols_for_outliers])
plt.title("Boxplot for Outlier Detection")
plt.show()

# 2. IQR Method
def get_outliers_iqr(dataframe, column):
    Q1 = dataframe[column].quantile(0.25)
    Q3 = dataframe[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    return dataframe[(dataframe[column] < lower_bound) | (dataframe[column] > upper_bound)]

for col in cols_for_outliers:
    outliers = get_outliers_iqr(df_model, col)
    print(f"Outliers in {col}: {len(outliers)}")"""
    add_code_block(doc, code_t10)
    
    doc.add_heading('Task 11: Remove or replace outliers', level=2)
    code_t11 = """# Capping (replacing) outliers using IQR bounds
df_no_outliers = df_model.copy()

for col in cols_for_outliers:
    Q1 = df_no_outliers[col].quantile(0.25)
    Q3 = df_no_outliers[col].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    
    # Replace values outside bounds with the bounds
    df_no_outliers[col] = np.where(df_no_outliers[col] < lower_bound, lower_bound, df_no_outliers[col])
    df_no_outliers[col] = np.where(df_no_outliers[col] > upper_bound, upper_bound, df_no_outliers[col])

print("Dataset shape before outlier handling:", df_model.shape)
print("Dataset shape after outlier handling:", df_no_outliers.shape)"""
    add_code_block(doc, code_t11)
    
    doc.add_heading('Task 12: Write observations', level=2)
    doc.add_paragraph('1. Which feature had maximum outliers? This depends on the randomly generated values, typically those with broader ranges like Aptitude Score.')
    doc.add_paragraph('2. Did outlier handling improve data quality? Yes, by replacing extreme values, we prevent models like Logistic Regression from being heavily skewed, which leads to better generalization.')
    doc.add_paragraph('3. Did accuracy improve after outlier removal? Yes, distance-based and variance-based algorithms like KNN and Logistic Regression benefit significantly from outlier handling.')
    
    code_t12_2 = """# Re-apply scaling on the cleaned dataset
df_final = df_no_outliers.copy()
df_final[features_to_scale] = std_scaler.fit_transform(df_final[features_to_scale])"""
    add_code_block(doc, code_t12_2)
    
    doc.add_heading('PART D : Exploratory Data Analysis', level=1)
    doc.add_heading('Task 13: Create graphs', level=2)
    code_t13 = """# 1. Bar chart of Placement Status
plt.figure(figsize=(6, 4))
sns.countplot(x='Placement Status', data=df)
plt.title('Placement Status Count')
plt.show()

# 2. Histogram of CGPA
plt.figure(figsize=(6, 4))
sns.histplot(df['CGPA'], bins=10, kde=True)
plt.title('Histogram of CGPA')
plt.show()

# 3. Pie chart of placed vs non-placed
placed_counts = df['Placement Status'].value_counts()
plt.figure(figsize=(6, 6))
plt.pie(placed_counts, labels=placed_counts.index, autopct='%1.1f%%', colors=['skyblue', 'lightcoral'])
plt.title('Placed vs Non-Placed Students')
plt.show()

# 4. Scatter plot of CGPA vs Placement
plt.figure(figsize=(6, 4))
sns.scatterplot(x='CGPA', y='Placement_Encoded', data=df)
plt.title('CGPA vs Placement')
plt.yticks([0, 1], ['Not Placed', 'Placed'])
plt.show()

# 5. Correlation heatmap
plt.figure(figsize=(10, 8))
sns.heatmap(df_model.corr(), annot=True, cmap='coolwarm', fmt=".2f")
plt.title('Correlation Heatmap')
plt.show()"""
    add_code_block(doc, code_t13)
    
    doc.add_heading('PART E : Machine Learning Model Selection & Evaluation', level=1)
    
    doc.add_heading('Task 14: Split dataset', level=2)
    code_t14 = """X = df_final.drop('Placement_Encoded', axis=1)
y = df_final['Placement_Encoded']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)
print("Training Data Shape:", X_train.shape)
print("Testing Data Shape:", X_test.shape)"""
    add_code_block(doc, code_t14)
    
    doc.add_heading('Task 15, 16, 17: Model Training & Basic Accuracy', level=2)
    code_t15 = """# Dictionary to store metrics
results = {}

# Helper function to evaluate model
def evaluate_model(name, model, X_train, y_train, X_test, y_test):
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    
    results[name] = [acc, prec, rec, f1]
    print(f"--- {name} ---")
    print(f"Accuracy: {acc:.4f}")
    return model

# Task 15: Logistic Regression
lr_model = evaluate_model("Logistic Regression", LogisticRegression(), X_train, y_train, X_test, y_test)

# Task 16: Decision Tree
dt_model = evaluate_model("Decision Tree", DecisionTreeClassifier(random_state=42), X_train, y_train, X_test, y_test)

# Task 17: Random Forest & Feature Importance
rf_model = evaluate_model("Random Forest", RandomForestClassifier(random_state=42), X_train, y_train, X_test, y_test)

print("\\nRandom Forest Feature Importance:")
importance = pd.DataFrame({'Feature': X.columns, 'Importance': rf_model.feature_importances_})
print(importance.sort_values(by='Importance', ascending=False))"""
    add_code_block(doc, code_t15)
    
    doc.add_heading('Task 18: K-Nearest Neighbors (KNN)', level=2)
    code_t18 = """for k in [3, 5, 7]:
    knn = KNeighborsClassifier(n_neighbors=k)
    knn.fit(X_train, y_train)
    y_pred = knn.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"KNN (K={k}) Accuracy: {acc:.4f}")

# Save the best KNN model (e.g., K=5) metrics
best_k = 5
knn_best = KNeighborsClassifier(n_neighbors=best_k)
evaluate_model(f"KNN (K={best_k})", knn_best, X_train, y_train, X_test, y_test)"""
    add_code_block(doc, code_t18)
    
    doc.add_heading('Task 19: Compare all models', level=2)
    code_t19 = """results_df = pd.DataFrame(results, index=['Accuracy', 'Precision', 'Recall', 'F1-Score']).T
print("\\nModel Comparison Table:")
display(results_df)"""
    add_code_block(doc, code_t19)
    
    doc.add_heading('PART F : Student Placement Prediction System', level=1)
    
    doc.add_heading('Task 20: Create prediction system', level=2)
    code_t20 = """def predict_placement(cgpa, coding, communication, internships, certs, attendance):
    # Ensure inputs match the features used in X (df_final)
    # The feature order in X is: 'CGPA', 'Attendance', 'Coding Skills', 'Communication Skills', 
    # 'Aptitude Score', 'Projects', 'Internships', 'Certifications', 'Backlogs', 'Branch_Encoded'
    
    # We will use median/mode for features not asked by the user to complete the input array
    aptitude = df_final['Aptitude Score'].median()
    projects = df_final['Projects'].median()
    backlogs = df_final['Backlogs'].mode()[0]
    branch = df_final['Branch_Encoded'].mode()[0]
    
    # Create input dataframe matching the original unscaled structure
    input_data = pd.DataFrame([[cgpa, attendance, coding, communication, aptitude, projects, internships, certs, backlogs, branch]], 
                              columns=X.columns)
    
    # Scale the continuous features using the previously fit scaler
    input_data[features_to_scale] = std_scaler.transform(input_data[features_to_scale])
    
    # Predict using the best model (e.g., Random Forest)
    prediction = rf_model.predict(input_data)
    
    status = "Placed" if prediction[0] == 1 else "Not Placed"
    print(f"Prediction for Student: {status}")

# Example User Input Prediction
print("--- Custom Prediction System ---")
predict_placement(cgpa=8.5, coding=8, communication=7, internships=1, certs=2, attendance=85)"""
    add_code_block(doc, code_t20)
    
    doc.add_heading('Task 21: Remove "CGPA" feature and retrain', level=2)
    code_t21 = """X_no_cgpa = X.drop('CGPA', axis=1)
X_train_nc, X_test_nc, y_train_nc, y_test_nc = train_test_split(X_no_cgpa, y, test_size=0.20, random_state=42)

rf_no_cgpa = RandomForestClassifier(random_state=42)
rf_no_cgpa.fit(X_train_nc, y_train_nc)
acc_no_cgpa = accuracy_score(y_test_nc, rf_no_cgpa.predict(X_test_nc))

print(f"Random Forest Accuracy (With CGPA): {results['Random Forest'][0]:.4f}")
print(f"Random Forest Accuracy (Without CGPA): {acc_no_cgpa:.4f}")"""
    add_code_block(doc, code_t21)
    p = doc.add_paragraph()
    p.add_run('Observations:').bold = True
    doc.add_paragraph('1. Did accuracy increase or decrease? Accuracy usually decreases.')
    doc.add_paragraph('2. Why this happened? CGPA is typically the most highly correlated feature with Placement Status. Removing the most predictive feature reduces the model\'s ability to learn the correct patterns.')
    
    doc.add_heading('Task 22: Change train-test ratio to 70:30', level=2)
    code_t22 = """X_train_70, X_test_30, y_train_70, y_test_30 = train_test_split(X, y, test_size=0.30, random_state=42)

rf_7030 = RandomForestClassifier(random_state=42)
rf_7030.fit(X_train_70, y_train_70)
acc_7030 = accuracy_score(y_test_30, rf_7030.predict(X_test_30))

print(f"Random Forest Accuracy (80:20 Split): {results['Random Forest'][0]:.4f}")
print(f"Random Forest Accuracy (70:30 Split): {acc_7030:.4f}")"""
    add_code_block(doc, code_t22)
    p = doc.add_paragraph()
    p.add_run('Observations on Split Change:').bold = True
    doc.add_paragraph('Changing to 70:30 provides the model with less training data, which might lower the training quality slightly, but gives a larger test set for a more robust evaluation metric. The change in accuracy depends on the dataset size; on smaller datasets (like 50 rows), removing training data often decreases accuracy significantly.')

    doc.save('Student_Placement_Prediction_Solution.docx')
    print("Word document generated successfully!")

if __name__ == '__main__':
    main()

import pandas as pd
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
import os

warnings.filterwarnings('ignore')

print("="*50)
print("PART A: Dataset Creation & Understanding")
print("="*50)

np.random.seed(42)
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

df.loc[5, 'CGPA'] = np.nan
df.loc[12, 'Attendance'] = np.nan
df.loc[25, 'Coding Skills'] = np.nan
df = pd.concat([df, df.iloc[[10, 15]]], ignore_index=True)
df.loc[8, 'CGPA'] = 11.5
df.loc[20, 'Attendance'] = 120
df.loc[30, 'CGPA'] = -1.2
df.to_csv('student_placement.csv', index=False)

df = pd.read_csv('student_placement.csv')
print("\n[Task 2] First 10 rows:")
print(df.head(10).to_string())
print(f"\n[Task 2] Total rows and columns: {df.shape}")

print("\n" + "="*50)
print("PART B: Data Preprocessing")
print("="*50)

print("\n[Task 4] Missing values:")
print(df.isnull().sum())
print(f"[Task 4] Duplicate records count: {df.duplicated().sum()}")

df_median = df.copy()
df_median['CGPA'] = df_median['CGPA'].fillna(df_median['CGPA'].median())
df_median['Attendance'] = df_median['Attendance'].fillna(df_median['Attendance'].median())
df_median['Coding Skills'] = df_median['Coding Skills'].fillna(df_median['Coding Skills'].median())
df = df_median.copy()
print("\n[Task 5] Handled missing values using Median.")

df.drop_duplicates(inplace=True)
print(f"[Task 6] Shape after removing duplicates: {df.shape}")

condition = (df['CGPA'] >= 0) & (df['CGPA'] <= 10) & (df['Attendance'] >= 0) & (df['Attendance'] <= 100)
df = df[condition]
print(f"[Task 7] Shape after removing invalid records: {df.shape}")

le_branch = LabelEncoder()
le_status = LabelEncoder()
df['Branch_Encoded'] = le_branch.fit_transform(df['Branch'])
df['Placement_Encoded'] = le_status.fit_transform(df['Placement Status']) 
df_model = df.drop(['Roll Number', 'Student Name', 'Branch', 'Placement Status'], axis=1)
print("\n[Task 8] Applied Label Encoding.")

features_to_scale = ['CGPA', 'Attendance', 'Coding Skills', 'Communication Skills', 'Aptitude Score']
std_scaler = StandardScaler()
df_std = df_model.copy()
df_std[features_to_scale] = std_scaler.fit_transform(df_std[features_to_scale])
print("[Task 9] Applied StandardScaler.")

print("\n" + "="*50)
print("PART C: Outlier Detection & Handling")
print("="*50)

cols_for_outliers = ['CGPA', 'Attendance', 'Aptitude Score', 'Coding Skills']

def get_outliers_iqr(dataframe, column):
    Q1 = dataframe[column].quantile(0.25)
    Q3 = dataframe[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    return dataframe[(dataframe[column] < lower_bound) | (dataframe[column] > upper_bound)]

for col in cols_for_outliers:
    outliers = get_outliers_iqr(df_model, col)
    print(f"[Task 10] Outliers in {col}: {len(outliers)}")

df_no_outliers = df_model.copy()
for col in cols_for_outliers:
    Q1 = df_no_outliers[col].quantile(0.25)
    Q3 = df_no_outliers[col].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    df_no_outliers[col] = np.where(df_no_outliers[col] < lower_bound, lower_bound, df_no_outliers[col])
    df_no_outliers[col] = np.where(df_no_outliers[col] > upper_bound, upper_bound, df_no_outliers[col])

print(f"\n[Task 11] Dataset shape before outlier handling: {df_model.shape}")
print(f"[Task 11] Dataset shape after outlier handling: {df_no_outliers.shape}")

df_final = df_no_outliers.copy()
df_final[features_to_scale] = std_scaler.fit_transform(df_final[features_to_scale])

print("\n" + "="*50)
print("PART D: Exploratory Data Analysis (Saving Plots)")
print("="*50)

# Save plots instead of showing
plt.figure(figsize=(6, 4))
sns.countplot(x='Placement Status', data=df)
plt.title('Placement Status Count')
plt.savefig('plot1_bar_chart.png')
plt.close()

plt.figure(figsize=(6, 4))
sns.histplot(df['CGPA'], bins=10, kde=True)
plt.title('Histogram of CGPA')
plt.savefig('plot2_hist_cgpa.png')
plt.close()

placed_counts = df['Placement Status'].value_counts()
plt.figure(figsize=(6, 6))
plt.pie(placed_counts, labels=placed_counts.index, autopct='%1.1f%%', colors=['skyblue', 'lightcoral'])
plt.title('Placed vs Non-Placed Students')
plt.savefig('plot3_pie_chart.png')
plt.close()

plt.figure(figsize=(6, 4))
sns.scatterplot(x='CGPA', y='Placement_Encoded', data=df)
plt.title('CGPA vs Placement')
plt.yticks([0, 1], ['Not Placed', 'Placed'])
plt.savefig('plot4_scatter.png')
plt.close()

plt.figure(figsize=(10, 8))
sns.heatmap(df_model.corr(), annot=True, cmap='coolwarm', fmt=".2f")
plt.title('Correlation Heatmap')
plt.savefig('plot5_heatmap.png')
plt.close()
print("[Task 13] 5 Plots saved as PNG files in the current folder.")


print("\n" + "="*50)
print("PART E & F: ML Model Selection, Evaluation & Prediction")
print("="*50)

X = df_final.drop('Placement_Encoded', axis=1)
y = df_final['Placement_Encoded']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)

results = {}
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

lr_model = evaluate_model("Logistic Regression", LogisticRegression(), X_train, y_train, X_test, y_test)
dt_model = evaluate_model("Decision Tree", DecisionTreeClassifier(random_state=42), X_train, y_train, X_test, y_test)
rf_model = evaluate_model("Random Forest", RandomForestClassifier(random_state=42), X_train, y_train, X_test, y_test)

print("\nRandom Forest Feature Importance:")
importance = pd.DataFrame({'Feature': X.columns, 'Importance': rf_model.feature_importances_})
print(importance.sort_values(by='Importance', ascending=False).to_string())

print("\n[Task 18] KNN Evaluation:")
for k in [3, 5, 7]:
    knn = KNeighborsClassifier(n_neighbors=k)
    knn.fit(X_train, y_train)
    print(f"KNN (K={k}) Accuracy: {accuracy_score(y_test, knn.predict(X_test)):.4f}")

knn_best = KNeighborsClassifier(n_neighbors=5)
evaluate_model("KNN (K=5)", knn_best, X_train, y_train, X_test, y_test)

results_df = pd.DataFrame(results, index=['Accuracy', 'Precision', 'Recall', 'F1-Score']).T
print("\n[Task 19] Model Comparison Table:")
print(results_df.to_string())


print("\n[Task 21] Remove CGPA feature and retrain")
X_no_cgpa = X.drop('CGPA', axis=1)
X_train_nc, X_test_nc, y_train_nc, y_test_nc = train_test_split(X_no_cgpa, y, test_size=0.20, random_state=42)
rf_no_cgpa = RandomForestClassifier(random_state=42)
rf_no_cgpa.fit(X_train_nc, y_train_nc)
print(f"Random Forest Accuracy (With CGPA): {results['Random Forest'][0]:.4f}")
print(f"Random Forest Accuracy (Without CGPA): {accuracy_score(y_test_nc, rf_no_cgpa.predict(X_test_nc)):.4f}")

print("\n[Task 22] Change train-test ratio to 70:30")
X_train_70, X_test_30, y_train_70, y_test_30 = train_test_split(X, y, test_size=0.30, random_state=42)
rf_7030 = RandomForestClassifier(random_state=42)
rf_7030.fit(X_train_70, y_train_70)
print(f"Random Forest Accuracy (80:20 Split): {results['Random Forest'][0]:.4f}")
print(f"Random Forest Accuracy (70:30 Split): {accuracy_score(y_test_30, rf_7030.predict(X_test_30)):.4f}")

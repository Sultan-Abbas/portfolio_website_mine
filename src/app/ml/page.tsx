'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface MLProject {
  num: string;
  title: string;
  tag: string;
  tagType: 'accent' | 'neutral' | 'outline';
  desc: string;
  stack: string;
  href: string;
  isExternal: boolean;
}

const ML_PROJECTS: MLProject[] = [
  {
    num: '01',
    title: 'Heart Disease Detection',
    tag: '98.54% accuracy',
    tagType: 'accent',
    desc: 'Benchmarked three classifiers — Logistic Regression at 85.4%, KNN at 74.6%, Random Forest at 98.5% — and shipped the Random Forest as a production web app: FastAPI inference backend, React front end, containerised with Docker. 0.99 F1, 1.00 precision and 0.98 recall, with zero false positives on the Disease class.',
    stack: 'Python · scikit-learn · FastAPI · React · Docker · Pandas · NumPy',
    href: 'https://github.com/Sultan-Abbas',
    isExternal: true
  },
  {
    num: '02',
    title: 'Weather Pipeline & Temperature Prediction',
    tag: 'R² 0.996',
    tagType: 'accent',
    desc: 'Wrote the fetching script that collected 1,000 records — city, temperature, humidity, pressure, description, timestamps — into a structured database, then engineered temporal features and one-hot encoded the categoricals with a sklearn ColumnTransformer. Lasso 0.686, Linear 0.959, Random Forest 0.996; the winner was tuned with GridSearchCV, pickled, and deployed behind FastAPI.',
    stack: 'Apache Airflow · scikit-learn · FastAPI · React · Docker · SQL · MongoDB',
    href: 'https://github.com/Sultan-Abbas/ApacheAirflow-ETL',
    isExternal: true
  },
  {
    num: '03',
    title: 'SMS Spam Detection',
    tag: '5,572 messages',
    tagType: 'neutral',
    desc: 'Full NLP pipeline on the UCI SMS Spam Collection — tokenisation, stopword removal, Porter stemming with WordNet lemmatisation, regex cleaning — vectorised as Bag of Words at 2,500 features and benchmarked across Logistic Regression, Multinomial Naive Bayes and SVC.',
    stack: 'Python · NLTK · scikit-learn · Pandas',
    href: 'https://github.com/Sultan-Abbas',
    isExternal: true
  },
  {
    num: '04',
    title: 'Customer Churn Analysis',
    tag: 'RNN',
    tagType: 'neutral',
    desc: 'Trained a recurrent network on sequential customer behaviour, leaning on the temporal dependencies to beat the baseline classifiers on churn prediction.',
    stack: 'Python · TensorFlow/Keras · Pandas',
    href: 'https://drive.google.com/drive/folders/1wZDEPSqcGeUIpbnYXlGStx03hYck2lBn?usp=drive_link',
    isExternal: true
  },
  {
    num: '05',
    title: 'Salary Estimation',
    tag: 'ANN regression',
    tagType: 'neutral',
    desc: 'An ANN predicting salary from experience, education and role features — preprocessing, feature engineering and hyperparameter tuning, evaluated on MAE, RMSE and R².',
    stack: 'Python · TensorFlow/Keras · Pandas · NumPy',
    href: 'https://drive.google.com/drive/folders/1HK471Jq8JjXf0QNohFgZkuEEWFT5MUoZ?usp=drive_link',
    isExternal: true
  },
  {
    num: '06',
    title: 'LLM-based evaluation layer',
    tag: 'See AgenticAI',
    tagType: 'outline',
    desc: 'Scoring agent output on relevance, completeness and accuracy, producing structured reports with per-dimension scores and an overall quality rating. Lives inside the research agent.',
    stack: 'Python · LangGraph · LLM evaluation',
    href: '/agenticai',
    isExternal: false
  }
];

export default function MLPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap', padding: 'clamp(24px, 4.5vw, 34px) var(--page-pad-x) 24px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-accent-700)' }}>
            Machine Learning · 6 projects
          </div>
          <h1 style={{ margin: '14px 0 0', fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-.025em', lineHeight: 0.95 }}>
            Models, benchmarked
            <br />
            and deployed.
          </h1>
        </div>
        <p style={{ maxWidth: '44ch', fontSize: '14px', opacity: 0.78, margin: 0, textWrap: 'pretty' }}>
          I don&apos;t stop at a notebook. Every model here was benchmarked against alternatives, tuned, then put behind an endpoint where the numbers had to hold.
        </p>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      <div style={{ padding: '8px var(--page-pad-x) 46px' }}>
        {ML_PROJECTS.map((item, idx) => {
          const TagClass = item.tagType === 'accent' ? 'tag tag-accent' : item.tagType === 'outline' ? 'tag tag-outline' : 'tag tag-neutral';

          const content = (
            <motion.div whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '10px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.4 }}>
                  {item.num}
                </span>
                <span style={{ fontSize: 'clamp(19px, 2.5vw, 23px)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </span>
                <span className={TagClass}>{item.tag}</span>
                <span style={{ marginLeft: 'auto', color: 'var(--color-accent)', fontWeight: 800 }}>→</span>
              </div>
              <p style={{ fontSize: '14px', opacity: 0.82, margin: '10px 0 12px', maxWidth: '88ch', textWrap: 'pretty' }}>
                {item.desc}
              </p>
              <div style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5 }}>
                {item.stack}
              </div>
            </motion.div>
          );

          if (item.isExternal) {
            return (
              <motion.a
                key={item.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '20px 0',
                  borderBottom: '1px solid var(--color-divider)',
                  color: 'inherit',
                  textDecoration: 'none'
                }}
              >
                {content}
              </motion.a>
            );
          }

          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
            >
              <Link
                href={item.href}
                style={{
                  display: 'block',
                  padding: '20px 0',
                  borderBottom: '1px solid var(--color-divider)',
                  color: 'inherit',
                  textDecoration: 'none'
                }}
              >
                {content}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

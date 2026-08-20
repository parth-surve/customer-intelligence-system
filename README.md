# 🚀 Customer Intelligence System

### Customer Retention & Churn Prediction using Machine Learning

The **Customer Intelligence System** is an end-to-end Machine Learning application that predicts whether a customer is likely to purchase again based on their purchasing behavior.

The project explores how customer transaction data can be transformed into meaningful behavioral features, used to train a classification model, and integrated into an actual application through a **FastAPI backend and React frontend**.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Key Features](#key-features)
- [Machine Learning Approach](#machine-learning-approach)
- [Backend](#backend)
- [Frontend](#frontend)
- [Deployment](#deployment)
- [Tech Stack](#tech-stack)
- [Current Limitations](#current-limitations)
- [Future Improvements](#future-improvements)
- [What I Learned](#what-i-learned)
- [Live Demo](#live-demo)
- [GitHub Repository](#github-repository)
- [Author](#author)

---

## Overview

Customer retention is an important challenge for businesses.

Customers have different purchasing behaviors. Some purchase frequently, some have higher spending patterns, while others may become less active over time.

The challenge is to identify these behavioral patterns and use historical customer data to estimate whether a customer is likely to return.

The **Customer Intelligence System** explores this problem using Machine Learning.

The system uses customer purchasing behavior and behavioral/value-oriented features to predict whether a customer is likely to purchase again.

The project also demonstrates the journey from:

**Customer Data → Feature Engineering → ML Model → FastAPI API → React Application**

Rather than keeping the Machine Learning model inside a notebook, the goal was to turn the ML workflow into an interactive application.

---

## Problem Statement

Businesses often have access to large amounts of customer transaction data, but raw data does not directly answer questions such as:

- Which customers are likely to return?
- Which customers may be less likely to return?
- Which behavioral patterns are associated with repeat purchases?
- How can Machine Learning predictions be made accessible through an application?

Manually analyzing customers individually can be difficult to scale.

The goal of this project is to use historical customer behavior to build a Machine Learning classification system that predicts whether a customer is likely to purchase again.

This prediction can serve as a foundation for more targeted customer-retention strategies.

---

## Solution

The Customer Intelligence System uses a Machine Learning classification approach to analyze customer behavior.

The general workflow is:

1. Analyze historical customer transaction data.
2. Derive behavioral and value-oriented customer features.
3. Use relevant RFM-based features as part of the customer representation.
4. Explore and compare classification models.
5. Select XGBoost as the final classification model.
6. Expose the trained model through a FastAPI REST API.
7. Connect the API to a React frontend.
8. Allow users to enter customer information.
9. Return a prediction and its associated probability.

This turns the Machine Learning model into an interactive application rather than keeping it as a standalone notebook experiment.

---

## Key Features

### 👤 Customer Prediction Studio

The application provides an interactive interface for entering customer information and generating a prediction.

### 📊 Customer Behavioral Inputs

The prediction interface includes customer-related inputs such as:

- Purchasing Frequency
- Monetary Total / Monetary Lifetime Value
- Average Order Value
- High Value Segment / Tier
- Activity Level

### 🧪 Test Profiles

The application includes predefined profiles that can be used to test different customer scenarios:

- VIP Customer
- Standard Repeat
- Low Activity

### 🤖 Customer Retention Prediction

The system predicts whether a customer is likely to return based on the provided behavioral information.

The application also displays a probability associated with the individual prediction.

> **Note:** The probability displayed for an individual customer is not the overall accuracy of the Machine Learning model.

### 🎯 Retention-Oriented Recommendation

The application can provide a recommended retention-oriented action based on the prediction.

For example, a customer may receive a loyalty-oriented recommendation based on their predicted behavior.

---

## Machine Learning Approach

The project treats customer retention as a **Machine Learning classification problem**.

### Customer Feature Engineering

Customer transaction information is transformed into behavioral and customer-value features.

The project uses an **RFM-based approach** to represent customer behavior, with relevant features such as purchasing frequency and monetary value being used in the prediction workflow.

### Model Comparison

Different classification models were explored and compared during development.

The goal was to evaluate different approaches before selecting the final model.

### XGBoost

**XGBoost Classifier** was selected as the final Machine Learning model based on the model comparison performed during development.

The trained model is integrated into the backend so predictions can be generated through an API.

---

## Backend

The Machine Learning prediction functionality is exposed through a **FastAPI REST API**.

The backend receives customer information, processes the required inputs, passes them to the trained Machine Learning model, and returns the prediction and associated probability.

### Backend Technologies

- Python
- FastAPI
- Scikit-learn
- XGBoost
- Pandas
- NumPy
- REST API

---

## Frontend

The project includes a **React-based frontend** that provides an interface for interacting with the prediction system.

The current application includes:

- Customer Prediction Studio
- Single customer profile inputs
- Predefined test profiles
- Customer behavioral inputs
- Prediction result
- Prediction probability
- Retention-oriented recommended actions

The React frontend communicates with the FastAPI prediction endpoint.

### Frontend Collaboration

The frontend was developed with help from a friend who contributed to the frontend implementation and improvements.

A big thanks to **[Friend's Name](FRIEND'S_LINKEDIN_URL)** for the frontend contribution and collaboration.

---

## Deployment

The project has been deployed as an interactive Machine Learning application.

### Frontend

- React
- Vercel

### Backend

- FastAPI
- REST API

The frontend communicates with the configured FastAPI prediction endpoint.

The current frontend also includes an offline/fallback preview mode when the prediction API is unavailable.

> The offline fallback is a frontend behavior and should not be interpreted as the ML backend always being available.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn, XGBoost |
| Feature Engineering | RFM-based Customer Features |
| Backend | FastAPI |
| API | REST API |
| Frontend | React |
| Deployment | Vercel |
| Version Control | Git, GitHub |

---

## Current Limitations

This project was built as a learning-focused Machine Learning application and has several areas that could be improved before being considered a production-grade customer analytics platform.

Current limitations include:

- The model is based on the available customer transaction data.
- The feature set is limited to the features used during development.
- Further model validation would be required before using predictions for real-world business decisions.
- The current deployment architecture is relatively simple.
- The application includes an offline/fallback preview mode.
- More extensive monitoring and validation would be required for production use.

---

## Future Improvements

Potential improvements include:

### Machine Learning

- Hyperparameter tuning
- Further model experimentation
- Additional customer behavioral features
- Improved feature engineering
- More robust model validation

### Customer Intelligence

- Improved customer segmentation
- More detailed customer profiles
- Additional retention strategies
- More customer-level analytics

### Engineering

- More robust deployment architecture
- Improved API monitoring
- Logging and observability
- Automated testing
- Production-ready infrastructure

---

## What I Learned

This project helped me understand how to move from developing a Machine Learning model in a notebook to building an actual ML-powered application.

Some of the key areas I explored include:

- Customer behavior analysis
- RFM-based feature engineering
- Classification models
- Model comparison
- XGBoost
- FastAPI
- REST API development
- Connecting a React frontend to an ML backend
- Model serving
- Application deployment
- End-to-end Machine Learning application development

One of my biggest takeaways was that building a Machine Learning application involves much more than training a model.

The model needs to be connected to an API, integrated with an application interface, and deployed so that users can actually interact with it.

---

## Live Demo

Try the deployed application:

**[Customer Intelligence System — Live Demo](https://customer-intelligence-system.vercel.app/)**

---

## GitHub Repository

View the source code and project files:

**[Customer Intelligence System — GitHub](https://github.com/parth-surve/customer-intelligence-system)**

---

## Author

### Parth Surve

Computer Engineering Student | AI & Automation Explorer

Interested in:

- Artificial Intelligence
- Machine Learning
- Generative AI
- Backend Engineering
- AI-powered Applications

**GitHub:**  
https://github.com/parth-surve

---

## Acknowledgements

Special thanks to **[Yashwant Singh](https://github.com/codewizard-26) ,[Linkedin](https://www.linkedin.com/in/yashwant-singh26/)** for collaborating on the frontend development and improvements.

This project was built as part of my journey toward understanding and building practical Machine Learning applications.

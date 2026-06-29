from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import pdfplumber
import io
import json
from typing import List

app = FastAPI(title='Personal Finance AI Assistant API')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

class Transaction(BaseModel):
    description: str
    amount: float
    date: str
    category: str = 'Other'

@app.get('/health')
def health():
    return {'status': 'ok'}

@app.post('/upload', response_model=List[Transaction])
def upload_transactions(file: UploadFile = File(...)):
    filename = file.filename or ''
    contents = file.file.read()

    if filename.lower().endswith('.csv'):
        df = pd.read_csv(io.BytesIO(contents))
        transactions = []
        for _, row in df.iterrows():
            transactions.append(Transaction(
                description=str(row.get('description', 'Unknown')),
                amount=float(row.get('amount', 0)),
                date=str(row.get('date', '2026-01-01')),
                category='Other'
            ))
        return transactions

    if filename.lower().endswith('.pdf'):
        with pdfplumber.open(io.BytesIO(contents)) as pdf:
            text = '\n'.join(page.extract_text() or '' for page in pdf.pages)
        return [Transaction(description='Parsed PDF statement', amount=0.0, date='2026-01-01', category='Other')]

    raise HTTPException(status_code=400, detail='Unsupported file type')

@app.post('/categorize')
def categorize(payload: dict):
    description = payload.get('description', '')
    category = 'Other'
    if 'coffee' in description.lower() or 'restaurant' in description.lower() or 'food' in description.lower():
        category = 'Food'
    elif 'uber' in description.lower() or 'metro' in description.lower() or 'gas' in description.lower():
        category = 'Transport'
    elif 'salary' in description.lower() or 'payroll' in description.lower():
        category = 'Income'
    return {'category': category, 'confidence': 0.88, 'subcategory': 'Auto-detected'}

@app.get('/forecast')
def forecast():
    return {
        'monthly_projection': [1200, 1300, 1450, 1550, 1680, 1760],
        'confidence': 0.81,
        'summary': 'Spending is projected to rise moderately over the next quarter.'
    }

@app.post('/chat')
def chat(payload: dict):
    message = payload.get('message', '')
    return {
        'reply': f"You asked about: {message}. I can help you analyze spending trends, budgets, and forecast cash flow."
    }

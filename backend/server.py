from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import boto3
import json

app = FastAPI()

# Allow requests from frontend
app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

@app.post("/submit-form")
async def submit_form(request: Request):
	data = await request.json()
	s3 = boto3.client("s3")
	# Replace 'your-bucket-name' with your actual S3 bucket name
	s3.put_object(
		Bucket="your-bucket-name",
		Key=f"forms/{data['email']}.json",
		Body=json.dumps(data)
	)
	return {"message": "Form saved to S3"}
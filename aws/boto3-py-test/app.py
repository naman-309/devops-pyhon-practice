import boto3
from dotenv import load_dotenv
import os

load_dotenv(override=True)
ACCESS_KEY_ID = os.getenv('ACCESS_KEY_ID')
SECRET_ACCESS_KEY = os.getenv('SECRET_ACCESS_KEY')

s3 = boto3.resource(
    's3',
    aws_access_key_id=ACCESS_KEY_ID,
    aws_secret_access_key=SECRET_ACCESS_KEY
)

# get all buckets
for bucket in s3.buckets.all():
    print(bucket.name)
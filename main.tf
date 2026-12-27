terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~>5.92"
    }

    random = {
      source  = "hashicorp/random"
      version = "3.9.0"
    }
  }
}

variable "region" {
  description = "default region for the bucket"
  default     = "ap-south-1"
  type        = string
}

provider "aws" {
  region = var.region
}

resource "random_id" "rand_id" {
  byte_length = 8
}

#*!creating bucket
resource "aws_s3_bucket" "mywebapp-bucket" {
  bucket = "mywebapp-bucket-${random_id.rand_id.hex}"
}

#*!bucket allow all  public access policy
resource "aws_s3_bucket_public_access_block" "example" {
  bucket = aws_s3_bucket.mywebapp-bucket.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

#*!bucket policy to alloy all user to read only file
resource "aws_s3_bucket_policy" "mywebapp-policy" {
  bucket = aws_s3_bucket.mywebapp-bucket.id
  policy = jsonencode(
    {
      Version = "2012-10-17",
      Statement = [
        {
          Sid       = "PublicReadGetObject",
          Effect    = "Allow",
          Principal = "*",
          Action    = "s3:GetObject",
          Resource  = "arn:aws:s3:::${aws_s3_bucket.mywebapp-bucket.id}/*"
        }
      ]
    }
  )
}

#*!enabling the bucket hosting
resource "aws_s3_bucket_website_configuration" "mywebapp" {
  bucket = aws_s3_bucket.mywebapp-bucket.id

  index_document {
    suffix = "index.html"
  }
}

#*!uploading the file to the bucket 
resource "aws_s3_object" "index_html" {
  bucket       = aws_s3_bucket.mywebapp-bucket.bucket
  source       = "./index.html"
  key          = "index.html"
  content_type = "text/html"
}
resource "aws_s3_object" "style_css" {
  bucket       = aws_s3_bucket.mywebapp-bucket.bucket
  source       = "./style.css"
  key          = "style.css"
  content_type = "text/css"
}
resource "aws_s3_object" "script_js" {
  bucket       = aws_s3_bucket.mywebapp-bucket.bucket
  source       = "./script.js"
  key          = "script.js"
  content_type = "text/script"
}

#*!to get the bucket endpoint as output in terminal
output "bucket_endpoint" {
  value = aws_s3_bucket_website_configuration.mywebapp.website_endpoint
}

# 🌐 Static Website Hosting Using Terraform on AWS S3

A beginner-friendly Infrastructure as Code (IaC) project that automates static website hosting on **Amazon S3 using Terraform**.

This project demonstrates how to provision AWS infrastructure, configure S3 static website hosting, manage bucket permissions, and deploy website files using Terraform.

## 🚀 Project Overview

Instead of manually creating and configuring an S3 bucket through the AWS Management Console, I used Terraform to automate the entire infrastructure setup.

Terraform provisions the S3 bucket, configures public read access, enables static website hosting, and uploads the website's HTML, CSS, and JavaScript files.

## 🏗️ Architecture Diagram

```mermaid
flowchart TD
    A["Developer"] --> B["Terraform CLI"]
    B --> C["AWS Provider"]
    C --> D["Amazon S3 Bucket"]
    D --> E["Public Access Configuration"]
    D --> F["Bucket Policy"]
    D --> G["Static Website Hosting"]
    H["index.html"] --> I["Website Files Upload"]
    J["style.css"] --> I
    K["script.js"] --> I
    I --> D
    L["Web Browser"] --> M["S3 Website Endpoint"]
    M --> D
```

## 🛠️ Technologies & AWS Services

| Technology / Service | Purpose |
|---|---|
| Terraform | Infrastructure provisioning |
| AWS S3 | Static website hosting and file storage |
| AWS Provider | Terraform integration with AWS |
| Random Provider | Generate a unique bucket suffix |
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Website interactivity |

## 📁 Project Structure

```text
project-static-website/
│
├── main.tf
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

## ⚙️ Infrastructure Components

### 1. AWS Provider Configuration
- Configured AWS provider.
- Default AWS region: `ap-south-1` (Mumbai).
- Used Terraform's random provider to generate a unique bucket suffix.

### 2. S3 Bucket Creation
- Created an S3 bucket using Terraform.
- Generated a unique bucket name using the random ID resource.

### 3. Public Access Configuration
- Configured S3 public access settings.
- Created an S3 bucket policy allowing public read-only access (`s3:GetObject`).

### 4. Static Website Hosting
- Enabled static website hosting.
- Configured `index.html` as the index document.

### 5. Website File Upload
Terraform automatically uploads the following files:

- `index.html` – Website structure.
- `style.css` – Website styling.
- `script.js` – Website functionality.

### 6. Website Endpoint Output
Configured a Terraform output to retrieve the S3 static website endpoint after deployment.

## 🔄 Deployment Workflow

1. Write Terraform configuration.
2. Initialize Terraform providers.
3. Validate Terraform configuration.
4. Review the infrastructure execution plan.
5. Apply Terraform configuration.
6. Create and configure the S3 bucket.
7. Upload website files.
8. Retrieve the website endpoint.
9. Open the website in a browser.

## 💻 Prerequisites

Before running this project, make sure you have:

- An AWS account.
- AWS CLI installed.
- Terraform installed.
- Git installed.
- AWS credentials configured with the necessary IAM permissions.

## 🚀 How to Run This Project

**Step 1: Clone the repository**

```bash
git clone https://github.com/riteshP777/Static-Website-Hosting-Using-Terraform.git
```

**Step 2: Navigate to the project directory**

```bash
cd Static-Website-Hosting-Using-Terraform
```

**Step 3: Configure AWS credentials**

```bash
aws configure
```

**Step 4: Initialize Terraform**

```bash
terraform init
```

**Step 5: Validate the configuration**

```bash
terraform validate
```

**Step 6: Preview infrastructure changes**

```bash
terraform plan
```

**Step 7: Deploy infrastructure**

```bash
terraform apply
```

Type `yes` when prompted.

**Step 8: Get the website URL**

```bash
terraform output bucket_endpoint
```

Open the generated endpoint in your browser to access the website.

## 🧹 Destroy Infrastructure

To remove the infrastructure created by Terraform:

```bash
terraform destroy
```

Confirm with `yes` when prompted.

Note: Ensure that the S3 bucket is empty before destroying it.

## 🔐 Security Considerations

- This project enables public read access to demonstrate S3 static website hosting.
- Do not store confidential information in a publicly accessible bucket.
- Never upload AWS access keys or secret credentials to GitHub.
- Exclude Terraform state files (`*.tfstate`) and sensitive variable files from version control.
- For production deployments, consider CloudFront with Origin Access Control and a private S3 bucket.

## 📚 What I Learned

Through this project, I gained practical experience with:

- Infrastructure as Code using Terraform.
- AWS provider configuration.
- Terraform resource dependencies and references.
- AWS S3 bucket creation and configuration.
- S3 bucket policies and access permissions.
- Static website hosting on AWS.
- Automating website deployment using Terraform.
- Terraform outputs and infrastructure management.

## 👨‍💻 Author

**Ritesh Pawar**

Cloud & DevOps Enthusiast

- GitHub: https://github.com/riteshP777
- LinkedIn: https://www.linkedin.com/in/ritesh-pawar-a9579b336/

---

⭐ If you find this project useful, consider giving this repository a star!
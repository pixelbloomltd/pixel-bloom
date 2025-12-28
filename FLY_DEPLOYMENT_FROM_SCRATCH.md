# Pixel Bloom: Fly.io Deployment Guide (From Scratch)

**Author**: Manus AI
**Date**: December 26, 2025

This guide provides a complete, step-by-step process to deploy your Pixel Bloom website to Fly.io from scratch. This ensures a clean setup and populates the production database with all the content from the working sandbox.

---

## 1. Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- **Fly.io CLI (`flyctl`)**: [Installation Guide][1]
- **Node.js & pnpm**: We recommend using a version manager like `nvm` or `fnm` to install Node.js v22+ and pnpm v10+.
- **Docker Desktop**: Required for building the application image locally. [Installation Guide][2]

[1]: https://fly.io/docs/hands-on/install-flyctl/
[2]: https://www.docker.com/products/docker-desktop/

## 2. Project Setup

First, download and extract the `pixel-bloom-deployment.zip` package provided with this guide. This package contains the complete, ready-to-deploy application.

Once extracted, navigate into the project directory from your terminal:

```bash
cd /path/to/pixel-bloom-local
```

Install all project dependencies using `pnpm`:

```bash
# This will install all necessary packages
pnpm install
```

## 3. Authenticate & Clean Up Fly.io

Log in to your Fly.io account. This will open a browser window for authentication.

```bash
flyctl auth login
```

To ensure a completely fresh start, **destroy all previous `pixel-bloom` applications** on your Fly.io account. This includes the web app and the database.

```bash
# List all your apps to get the exact names
flyctl apps list

# Destroy the old web app (e.g., pixel-bloom, pixel-bloom-site)
flyctl apps destroy <your-old-app-name>

# Destroy the old database app (e.g., pixel-bloom-db)
flyctl apps destroy <your-old-db-name>
```

## 4. Create & Configure New Fly.io Apps

We will now create a new web application and a new PostgreSQL database.

### Create the Web App

Launch a new application on Fly.io. We will name it `pixel-bloom-prod` and deploy it in the London (`lhr`) region. The `--no-deploy` flag creates the app without immediately deploying it.

```bash
flyctl launch --name pixel-bloom-prod --region lhr --no-deploy
```

### Create the PostgreSQL Database

Create a new, free PostgreSQL database. We will name it `pixel-bloom-prod-db` and attach it to our new web app.

```bash
# Create a new PostgreSQL database
flyctl postgres create --name pixel-bloom-prod-db --region lhr

# Attach the database to your web app
flyctl postgres attach pixel-bloom-prod-db --app pixel-bloom-prod
```

This will automatically set the `DATABASE_URL` secret on your `pixel-bloom-prod` application.

## 5. Deploy the Application

With the database attached, you can now deploy the application. This command builds the Docker image locally and pushes it to Fly.io.

```bash
flyctl deploy --app pixel-bloom-prod
```

## 6. Run Database Migrations & Seed Data

After the deployment is successful, you need to prepare the database. We will run two commands:

1.  **`pnpm migrate`**: Creates the database tables based on the schema.
2.  **`pnpm seed`**: Populates the tables with all your content (team, portfolio, etc.).

```bash
# 1. Run database migrations
flyctl ssh console -a pixel-bloom-prod -C "pnpm migrate"

# 2. Seed the database with your content
flyctl ssh console -a pixel-bloom-prod -C "pnpm seed"
```

## 7. Verify Deployment

Your website is now live and fully functional with all your content. You can open it by running:

```bash
flyctl open -a pixel-bloom-prod
```

Your new URL will be: **https://pixel-bloom-prod.fly.dev**

Congratulations! You have successfully deployed the Pixel Bloom website from scratch.

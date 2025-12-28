# Pixel Bloom Website: Manual Fly.io Deployment Guide

**Author**: Manus AI
**Date**: December 26, 2025

This guide provides step-by-step instructions to manually deploy the Pixel Bloom website to Fly.io. The backend is configured to use a PostgreSQL database.

## 1. Prerequisites

Before you begin, ensure you have the following command-line tools installed on your local machine:

- **Fly.io CLI (`flyctl`)**: The command-line interface for managing Fly.io apps. [Installation Guide][1]
- **Node.js**: Version 22.x or later. [Installation Guide][2]
- **pnpm**: A fast, disk space-efficient package manager. [Installation Guide][3]

[1]: https://fly.io/docs/hands-on/install-flyctl/
[2]: https://nodejs.org/en/download
[3]: https://pnpm.io/installation

## 2. Project Setup

First, download and extract the `pixel-bloom-local.zip` package that will be provided alongside this guide. This package contains all the necessary code and configuration files.

Once extracted, navigate into the project directory from your terminal:

```bash
cd /path/to/pixel-bloom-local
```

## 3. Authenticate with Fly.io

Log in to your Fly.io account using the CLI. This will open a browser window for you to authenticate.

```bash
flyctl auth login
```

## 4. Clean Up Existing Apps

To avoid conflicts, it is recommended to destroy the old, suspended `pixel-bloom` application. You can keep your existing PostgreSQL database (`pixel-bloom-db`).

```bash
# Destroy the old, suspended web application
flyctl apps destroy pixel-bloom

# IMPORTANT: Do NOT destroy your database app (pixel-bloom-db)
```

## 5. Prepare for New App Launch

We will now launch a new application, but first, we need the connection string for your existing PostgreSQL database.

### Get the Database Connection URL

Retrieve the `DATABASE_URL` from your `pixel-bloom-db` app secrets. Copy the full connection string that is returned.

```bash
flyctl secrets list -a pixel-bloom-db
```

It will look something like this: `postgres://...`

## 6. Launch the New Application

Now, launch a new application on Fly.io. We will use the name `pixel-bloom-site` and deploy it in the London (`lhr`) region. The `--no-deploy` flag creates the app without immediately deploying it, allowing us to set secrets first.

```bash
flyctl launch --name pixel-bloom-site --region lhr --no-deploy
```

### Set the Database Secret

Set the `DATABASE_URL` secret for your new `pixel-bloom-site` app using the connection string you copied in the previous step.

```bash
flyctl secrets set DATABASE_URL="<PASTE_YOUR_DATABASE_URL_HERE>" -a pixel-bloom-site
```

## 7. Deploy the Application

With the database secret configured, you can now deploy the application. The `--remote-only` flag tells Fly.io to use its own remote builders, so you don’t need Docker running locally.

```bash
flyctl deploy --remote-only --ha=false -a pixel-bloom-site
```

## 8. Run Database Migrations

After the deployment is successful, you need to run the database migrations to create the necessary tables in your PostgreSQL database.

```bash
flyctl ssh console -a pixel-bloom-site -C "pnpm migrate"
```

This command connects to your running application and executes the `pnpm migrate` script defined in `package.json`.

## 9. Verify Deployment

Your website should now be live and fully functional. You can open it by running:

```bash
flyctl open -a pixel-bloom-site
```

Congratulations! Your Pixel Bloom website is now deployed on Fly.io.

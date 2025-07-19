# Setup

## Prerequisites

- [Node >=20](https://github.com/nvm-sh/nvm)
- If using AWS services, [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html).
- Also check AWS LocalStack here: [LocalStack Documentation](https://docs.localstack.cloud/getting-started/)

## Setting up the project

1. Run `npm ci` to install the project's dependencies.
1. Run `chmod +x ./data/scripts/*.sh` to make all scripts executable.
1. Run `npm run dev:prepare` to generate the environment variables for the application.
1. Spin up the docker container by running `docker compose up -d`.
1. If you're using AWS Local services:
    - After you've started the docker container, you can set up everything related to AWS with: `npm run aws:prepare`.
    - You can also run each service setup command individually. See [AWS Services Configuration](#aws-services-configuration) for details.

## AWS Services Configuration

This template uses [LocalStack](https://localstack.cloud/) to emulate AWS services locally for development. The following AWS services are supported:

### Cognito (User Authentication)

If you are going to use AWS Cognito as Identity Provider, you will want to have a User Pool and User Pool Client for development. The template uses [cognito-local](https://github.com/jagregory/cognito-local) as an emulator for the real thing.

To configure Cognito for local environment, follow these steps:

1. Run `aws configure` and complete the prompts. You don't need to put any real values here, but the emulator requires you to have the AWS CLI configured with any credentials if you want to use the CLI against it. Here are some example of credentials that will get you going:

```
ACCESS_KEY: X
SECRET KEY: Y
REGION: ap-southeast-2
OUTPUT: json
```

![aws-configure-step](./aws-configure-step.png)

2. Run `npm run cognito:prepare` to generate a User Pool and User Pool Client for local development. If you have a cognito server already up with the port `9229` you can set in your `.env` file the `COGNITO_PORT` value to use a different port. The console will print in your terminal the `UserPoolId` and the `UserPoolClientId` needed for the API to validate JWTs with Cognito as the issuer. You need to put these values in your `.env` file.

> IMPORTANT:
>
> Any modification to the User Pool or User Pool Client can be made manually in `data/docker/volumes/cognito`.
>
> Changes will be applied after restarting the Cognito container.

![create-user-pool-step](./create-user-pool-step.png)

![user-pool-files](./user-pool-files.png)

### SQS (Simple Queue Service)

For message queuing functionality, the template includes SQS emulation:

1. Ensure you have set the `SQS_QUEUE_NAME` in your `.env` file.
1. Run `npm run sqs:prepare` to create a local SQS queue.
1. The script will automatically update your `.env` file with the `SQS_QUEUE_URL`.

### SNS (Simple Notification Service)

For publish/subscribe messaging:

1. Ensure you have set the `SNS_ARN_TOPIC` in your `.env` file.
1. Run `npm run sns:prepare` to create a local SNS topic.
1. The script will automatically update your `.env` file with the `SNS_ARN_TOPIC_URL`.

### S3 (Simple Storage Service)

For file storage:

1. Ensure you have set the `S3_BUCKET` in your `.env` file.
1. Run `npm run s3:prepare` to create a local S3 bucket.

### SES (Simple Email Service)

For email sending capabilities:

1. Ensure you have set the `SES_IDENTITY_EMAIL` in your `.env` file.
1. Run `npm run ses:prepare` to verify the email identity for SES.

### All AWS Services

To set up all AWS services at once, you can run:

```
npm run aws:prepare
```

This will execute all the individual AWS service setup scripts in sequence.

## Project Customization

Once you have the server up and running you will need to make this template appropriate for the project you're working on, that means replacing all the placeholder information (like project name, description and authors) with the ones of your project in `package.json`, `Swagger` and `Postman collections`.

## Recommended Tools

We recommend these tools to have the best possible development experience when using this template:

- [Eslint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [EditorConfig for VS Code](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)
- [Git Blame](https://marketplace.visualstudio.com/items?itemName=waderyan.gitblame)
- [Codeium](https://marketplace.visualstudio.com/items?itemName=Codeium.codeium)
- [YAML](https://marketplace.visualstudio.com/items?itemName=redhat.vscode-yaml)
- [PlantUML](https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml)

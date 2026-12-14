# GitHub MCP Agent – Agentic AI Pull Request Review System

An Agentic AI-powered GitHub Pull Request analysis system built using **TypeScript, Node.js, Model Context Protocol (MCP), GitHub REST API, and Google Gemini**.

The system retrieves GitHub Pull Request information, analyzes changed files, and generates AI-powered summaries, code reviews, and security reviews.

It supports both a local MCP server and a remotely deployed Streamable HTTP MCP server.

## Features

- **Pull Request Summarization:** Generate AI-powered summaries of GitHub Pull Requests.
- **AI Code Review:** Analyze code for possible bugs, code quality issues, edge cases, and performance concerns.
- **Security Review:** Identify potential security risks, including input validation issues, injection risks, and sensitive information exposure.
- **GitHub API Integration:** Retrieve Pull Request details and changed files using Octokit.
- **Agentic AI Workflow:** Use Gemini to understand requests and select appropriate MCP tools.
- **Remote MCP Server:** Connect to the deployed MCP server over Streamable HTTP.
- **Local MCP Server:** Run the MCP server locally using standard input/output (stdio).
- **API Key Authentication:** Protect the remote MCP endpoint using bearer-token authentication.
- **Environment-Based Configuration:** Keep API keys and credentials outside source code.

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Backend development |
| Node.js | Runtime environment |
| Express.js | REST API and HTTP server |
| Model Context Protocol (MCP) | AI-tool communication |
| Google Gemini | AI analysis and tool selection |
| GitHub REST API | Pull Request data retrieval |
| Octokit | GitHub API integration |
| Zod | Input validation |
| dotenv | Environment configuration |
| Render | Cloud deployment |
| MCP Inspector | MCP server testing |

## Architecture

```text
                 User
                   |
                   v
              MCP Client
                   |
                   v
              Google Gemini
                   |
          Selects suitable tool
                   |
                   v
                MCP Server
                   |
        +----------+----------+
        |          |          |
        v          v          v
   summarize_pr  review_pr  security_review
        |          |          |
        +----------+----------+
                   |
                   v
               Octokit
                   |
                   v
               GitHub API
                   |
                   v
          Pull Request Data
          Changed Files / Diffs
                   |
                   v
              Google Gemini
                   |
                   v
             AI Analysis
                   |
                   v
                 User
```

### Deployment Architecture

```text
          MCP Inspector / MCP Client
                     |
                     | HTTPS
                     | Bearer API Key
                     v
              Render Web Service
                     |
                     v
                 /mcp
                     |
                     v
             Remote MCP Server
                     |
          +----------+----------+
          |          |          |
          v          v          v
       Summary    Code Review  Security
          |          |          |
          +----------+----------+
                     |
                     v
                GitHub API
                     |
                     v
                 Gemini AI
```

## MCP Tools

### 1. `summarize_pr`

Generates an AI-powered summary of a GitHub Pull Request.

It analyzes:
- Main purpose of the Pull Request
- Changes introduced
- Files modified
- Overall summary

### 2. `review_pr`

Performs an AI-powered code review.

It analyzes:
- Possible bugs
- Code quality issues
- Edge cases
- Performance concerns
- Suggested improvements

### 3. `security_review`

Performs a security-focused Pull Request analysis.

It checks for potential issues such as:
- Hardcoded secrets
- Authentication and authorization issues
- Input validation problems
- Injection vulnerabilities
- Sensitive information exposure
- Unsafe API usage

*Note: AI-generated review findings are suggestions and should be manually verified before taking action.*

## Project Structure

```text
github-mcp-agent/
│
├── src/
│   ├── ai/
│   │   └── ai.service.ts
│   │
│   ├── config/
│   │   └── github.ts
│   │
│   ├── mcp/
│   │   ├── createServer.ts
│   │   └── server.ts
│   │
│   ├── service/
│   │   └── github.service.ts
│   │
│   ├── app.ts
│   └── client.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## How It Works

1. The user provides a GitHub Pull Request request.
2. Gemini understands the request and determines the appropriate operation.
3. The MCP client calls the relevant MCP tool.
4. The MCP server retrieves Pull Request details and changed files through the GitHub API.
5. The retrieved information is sent to Gemini for analysis.
6. The AI-generated summary, code review, or security review is returned to the user.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- GitHub Personal Access Token
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/Anurag017pratap/github-mcp-agent.git
```

### 2. Navigate to the Project

```bash
cd github-mcp-agent
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
GITHUB_TOKEN=your_github_token
GEMINI_API_KEY=your_gemini_api_key
MCP_API_KEY=your_secure_mcp_api_key
GEMINI_MODEL=your_configured_gemini_model
```

Replace the placeholder values with your own credentials and configured Gemini model.

**Important:** Never upload your real `.env` file or API keys to GitHub.

### 5. Build the Project

```bash
npm run build
```

### 6. Start the Application

```bash
npm start
```

For development:

```bash
npm run dev
```

## Running the Local MCP Server

The project supports a local MCP server using stdio transport.

Run:

```bash
npx tsx src/mcp/server.ts
```

The MCP server starts and makes the three tools available to a compatible MCP client.

## Remote MCP Server

The project also supports a remotely deployed MCP server using **Streamable HTTP transport**.

**Deployed MCP Endpoint:**

```text
https://github-mcp-agent-1gv9.onrender.com/mcp
```

The remote endpoint uses bearer-token authentication.

### Connect Using MCP Inspector

1. Start MCP Inspector:

```bash
npx @modelcontextprotocol/inspector
```

2. Add a server manually.
3. Configure the following:

| Setting | Value |
|---|---|
| Server ID | github-mcp-agent-remote |
| Transport | Streamable HTTP |
| URL | https://github-mcp-agent-1gv9.onrender.com/mcp |

4. Open the server's Settings.
5. Under Custom Headers, add:

```text
Header Name: Authorization
Header Value: Bearer YOUR_MCP_API_KEY
```

6. Save the settings and connect.

7. Open the Tools tab and test:
   - `summarize_pr`
   - `review_pr`
   - `security_review`

Example tool arguments:

```json
{
  "owner": "Anurag017pratap",
  "repo": "github-mcp-agent",
  "pullNumber": 1
}
```

## Deployment

The application is deployed using Render.

**Live Application:**

https://github-mcp-agent-1gv9.onrender.com

**Remote MCP Endpoint:**

https://github-mcp-agent-1gv9.onrender.com/mcp

Deployment configuration:

- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Environment variables are configured in the Render dashboard.

The remote MCP endpoint is protected using `MCP_API_KEY`.

*Note: Render's free service may spin down after inactivity, so the first request can take longer while the service starts.*

## Security

- Store credentials in environment variables.
- Never commit `.env` files.
- Use a GitHub token with only the required repository permissions.
- Protect remote MCP requests using bearer-token authentication.
- Avoid exposing API keys in logs, screenshots, or public repositories.
- Manually validate AI-generated security findings.

## Future Improvements

- GitHub webhook integration
- Automated Pull Request comments
- AI-generated code suggestions
- Multi-agent code review workflows
- Automated test generation
- Pull Request quality scoring
- CI/CD integration
- Support for additional AI providers

## Project Goal

The goal of this project is to demonstrate how **Agentic AI and the Model Context Protocol (MCP)** can be used to build an AI-powered software engineering workflow.

Instead of simply generating text, the system retrieves real GitHub data, selects appropriate tools, analyzes Pull Requests, and returns actionable AI-generated insights.

## Author

**Anurag Pratap**

GitHub: https://github.com/Anurag017pratap

Project Repository: https://github.com/Anurag017pratap/github-mcp-agent

## Screenshots + Demo

### MCP Inspector – Remote MCP Server

All three MCP tools are successfully connected and tested using MCP Inspector.

![MCP Inspector Tools](screenshots/mcp-tools.png)
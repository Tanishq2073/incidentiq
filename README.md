# IncidentIQ

IncidentIQ is a production-monitoring and incident-intelligence platform under active development.

The platform will receive application errors, group related failures, detect incidents and generate AI-assisted root-cause explanations.

## Current milestone

Day 1 foundation:

- ASP.NET Core API
- React and TypeScript frontend
- Frontend-to-API communication
- PostgreSQL Docker environment
- Clean Architecture project structure
- Git-based development workflow

## Architecture

```text
React + TypeScript
        |
        | REST API
        v
ASP.NET Core Web API
        |
        v
Application Layer
        |
        v
Domain Layer
        |
        v
Infrastructure Layer
        |
        v
PostgreSQL
```

## Backend structure

```text
src/
├── IncidentIQ.Api
├── IncidentIQ.Application
├── IncidentIQ.Domain
└── IncidentIQ.Infrastructure
```

## Frontend structure

```text
src/
└── incidentiq-web
```

## Local services

| Service         | Port |
| --------------- | ---: |
| Web application | 5173 |
| ASP.NET API     | 5000 |
| PostgreSQL      | 5432 |

## Run the database

```powershell
docker compose up -d postgres
```

## Run the API

```powershell
dotnet run --project .\src\IncidentIQ.Api\IncidentIQ.Api.csproj -- --urls http://localhost:5000
```

## Run the frontend

```powershell
cd .\src\incidentiq-web
npm run dev -- --port 5173 --strictPort
```

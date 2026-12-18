# CSC3020 Weather Dashboard

## Project Overview

The Weather Dashboard is a web application that displays current conditions and a five-day forecast for selected cities. Users can switch between Fahrenheit and Celsius, use sample data in Demo mode, or request live forecasts from Open-Meteo. Forecast notices are not official weather alerts.

**Student:** yasser el mahdi soualah mohammed  
**Course:** CSC3020 - Modern Technologies  
**Institution:** Madonna University

## Run locally

```bash
python docker/app.py
```

Open http://localhost:8000.

## Run with Docker

```bash
docker build -f docker/Dockerfile -t weather-dashboard .
docker run --rm -p 8000:8000 weather-dashboard
```

## Tests

```bash
python tests/smoke.py
node tests/dashboard.test.js
```

GitHub Actions runs these tests and builds the Docker image.

## Final Prototype & Documentation

- [Weather Dashboard (live prototype)](https://yassou911.github.io/CSC3020-Weather-Dashboard/)
- [Prototype source](./index.html)
- [Confluence project space](https://yassou39.atlassian.net/wiki/spaces/OOP)
- [Final documentation and reflection](https://yassou39.atlassian.net/wiki/spaces/OOP/pages/22085633/Final+Prototype+Documentation)
- [Jira board](https://yassou39.atlassian.net/jira/software/projects/CT/boards/2)
- [GitHub Actions](https://github.com/Yassou911/CSC3020-Weather-Dashboard/actions)
- [Successful Pages deployment](https://github.com/Yassou911/CSC3020-Weather-Dashboard/actions/runs/50256637407)

This repository is the final release of the [original development project](https://github.com/Yassou911/CSC3020-TermProject). Earlier milestone records and tool usage are documented in Confluence. The final release is deployed through GitHub Pages.

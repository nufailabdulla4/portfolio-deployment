# End-to-End DevOps Deployment and Monitoring

A personal portfolio website deployed on AWS EC2, containerized with Docker,
published to Docker Hub, and monitored with Prometheus and Grafana.

## Architecture
- **portfolio-server (EC2):** Docker container `portfolio-container` (Nginx), Node Exporter on port 9100
- **monitoring-server (EC2):** Prometheus (9090) and Grafana (3000)
- Prometheus scrapes Node Exporter over the private IP; Grafana uses Prometheus as its data source.

## Files
| File | Purpose |
| --- | --- |
| index.html, style.css, script.js | Portfolio website |
| Dockerfile | Builds the Nginx-based image |
| prometheus-scrape-job.yml | Scrape job added to /etc/prometheus/prometheus.yml |

## Build and run
    docker build -t portfolio:v1 .
    docker run -d --name portfolio-container -p 8000:80 portfolio:v1

## Docker Hub
Image: `nufailabdulla/portfolio:v1`

## Phases
1. EC2 + Nginx deployment
2. Docker install, image build, push to Docker Hub, container on port 8000
3. Monitoring server with Prometheus and Grafana
4. Node Exporter and Prometheus scrape job
5. Grafana data source, Node Exporter Full dashboard (ID 1860)

Author: Nufail Abdulla

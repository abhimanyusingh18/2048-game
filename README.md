# 2048 Game - Magnificent Edition

A production-grade implementation of the classic 2048 game with a premium UI, smooth animations, and responsive design.

## Features
- **Magnificent UI**: Glassmorphism effects, rich color palette, and smooth transitions.
- **Responsive Design**: Works perfectly on desktop and mobile.
- **Production Ready**: Includes Docker, Kubernetes, and PM2 configurations.
- **Automated Tests**: Unit tests for core game logic.

## Running Locally

### Static File
Simply open `index.html` in your browser.

### Using PM2 (Node.js)
Requires Node.js and PM2 installed (`npm install -g pm2 serve`).

```bash
pm2 start ecosystem.config.js
```
The game will be available at `http://localhost:8080`.

## Deployment

### Docker
Build and run the container:

```bash
docker build -t game-2048 .
docker run -d -p 80:80 game-2048
```
Access at `http://localhost`.

### Kubernetes
Deploy to your cluster:

```bash
kubectl apply -f k8s-deployment.yaml
```

## Testing
Open `test_runner.html` in your browser to run the automated unit tests.

## Project Structure
- `index.html`: Main game entry point.
- `style.css`: All styles and animations.
- `script.js`: Core game logic (GameManager, Grid, Tile).
- `tests.js`: Unit tests.
- `Dockerfile`: Docker configuration (Nginx).
- `k8s-deployment.yaml`: Kubernetes deployment resources.
- `ecosystem.config.js`: PM2 configuration.

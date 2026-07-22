/**
 * AuraCampus AI - 2.5D Interactive Map & Pathfinding Engine
 */

import { CAMPUS_DATA } from './data.js';

export class CampusMapEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.nodes = CAMPUS_DATA.nodes;
        this.edges = CAMPUS_DATA.edges;
        this.shuttles = CAMPUS_DATA.shuttles;
        
        this.selectedStartNode = "N_BUS_HUB";
        this.selectedEndNode = "N_ENG_BLOCK";
        this.activePath = [];
        this.routeMode = "shortest"; // shortest, covered, shuttle
        
        this.zoom = 1.0;
        this.panX = 0;
        this.panY = 0;
        
        this.hoveredNodeId = null;
        
        this.initCanvas();
        this.bindEvents();
        this.startSimulationTicker();
    }

    initCanvas() {
        const resize = () => {
            if (!this.canvas.parentElement) return;
            this.canvas.width = this.canvas.parentElement.clientWidth;
            this.canvas.height = this.canvas.parentElement.clientHeight;
            this.render();
        };
        window.addEventListener('resize', resize);
        resize();
    }

    bindEvents() {
        // Map Node Selection from Dropdowns
        const startSelect = document.getElementById('mapStartNode');
        const endSelect = document.getElementById('mapEndNode');
        const navBtn = document.getElementById('calcRouteBtn');
        const routeOpts = document.querySelectorAll('.route-opt-btn');

        if (startSelect && endSelect) {
            this.populateSelects(startSelect, endSelect);
            
            startSelect.addEventListener('change', (e) => {
                this.selectedStartNode = e.target.value;
                this.calculateRoute();
            });
            
            endSelect.addEventListener('change', (e) => {
                this.selectedEndNode = e.target.value;
                this.calculateRoute();
            });
        }

        if (navBtn) {
            navBtn.addEventListener('click', () => this.calculateRoute());
        }

        routeOpts.forEach(btn => {
            btn.addEventListener('click', (e) => {
                routeOpts.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.routeMode = btn.dataset.mode;
                this.calculateRoute();
            });
        });

        // Mouse hover interaction on Canvas
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = (e.clientX - rect.left - this.panX) / this.zoom;
            const mouseY = (e.clientY - rect.top - this.panY) / this.zoom;

            let found = null;
            Object.values(this.nodes).forEach(node => {
                const dx = mouseX - node.x;
                const dy = mouseY - node.y;
                if (Math.sqrt(dx * dx + dy * dy) < 25) {
                    found = node.id;
                }
            });

            if (this.hoveredNodeId !== found) {
                this.hoveredNodeId = found;
                this.canvas.style.cursor = found ? 'pointer' : 'grab';
                this.render();
            }
        });

        this.canvas.addEventListener('click', (e) => {
            if (this.hoveredNodeId) {
                if (e.shiftKey) {
                    this.selectedStartNode = this.hoveredNodeId;
                    const startSel = document.getElementById('mapStartNode');
                    if (startSel) startSel.value = this.hoveredNodeId;
                } else {
                    this.selectedEndNode = this.hoveredNodeId;
                    const endSel = document.getElementById('mapEndNode');
                    if (endSel) endSel.value = this.hoveredNodeId;
                }
                this.calculateRoute();
            }
        });
    }

    populateSelects(startSel, endSel) {
        startSel.innerHTML = '';
        endSel.innerHTML = '';
        
        Object.values(this.nodes).forEach(node => {
            const opt1 = document.createElement('option');
            opt1.value = node.id;
            opt1.textContent = `${node.name} (${node.zone})`;
            startSel.appendChild(opt1);

            const opt2 = document.createElement('option');
            opt2.value = node.id;
            opt2.textContent = `${node.name} (${node.zone})`;
            endSel.appendChild(opt2);
        });

        startSel.value = this.selectedStartNode;
        endSel.value = this.selectedEndNode;
        this.calculateRoute();
    }

    // Dijkstra's Pathfinding Algorithm
    calculateRoute() {
        const start = this.selectedStartNode;
        const end = this.selectedEndNode;
        
        if (start === end) {
            this.activePath = [start];
            this.updateRouteStepsUI([], 0);
            this.render();
            return;
        }

        const distances = {};
        const previous = {};
        const unvisited = new Set();

        Object.keys(this.nodes).forEach(nodeId => {
            distances[nodeId] = Infinity;
            previous[nodeId] = null;
            unvisited.add(nodeId);
        });
        distances[start] = 0;

        while (unvisited.size > 0) {
            let current = null;
            let minDist = Infinity;
            unvisited.forEach(nodeId => {
                if (distances[nodeId] < minDist) {
                    minDist = distances[nodeId];
                    current = nodeId;
                }
            });

            if (current === null || current === end) break;
            unvisited.delete(current);

            // Find neighbors
            this.edges.forEach(edge => {
                let neighbor = null;
                if (edge.from === current) neighbor = edge.to;
                if (edge.to === current) neighbor = edge.from;

                if (neighbor && unvisited.has(neighbor)) {
                    // Filter weight based on routeMode
                    let weight = edge.dist;
                    if (this.routeMode === 'covered' && !edge.covered) {
                        weight *= 2.5; // Penalty for un-covered path
                    }
                    
                    const alt = distances[current] + weight;
                    if (alt < distances[neighbor]) {
                        distances[neighbor] = alt;
                        previous[neighbor] = current;
                    }
                }
            });
        }

        // Reconstruct Path
        const path = [];
        let curr = end;
        while (curr) {
            path.unshift(curr);
            curr = previous[curr];
        }

        this.activePath = (path[0] === start) ? path : [];
        this.updateRouteStepsUI(this.activePath, distances[end]);
        this.render();
    }

    updateRouteStepsUI(path, totalDist) {
        const stepsContainer = document.getElementById('routeStepsList');
        const summaryBox = document.getElementById('routeSummaryText');
        
        if (!stepsContainer || !summaryBox) return;

        if (path.length <= 1) {
            summaryBox.innerHTML = `<strong>Selected same location.</strong>`;
            stepsContainer.innerHTML = `<div class="step-card"><i class="fa-solid fa-location-dot step-icon"></i><div>Already at destination</div></div>`;
            return;
        }

        const estWalkMins = Math.ceil((totalDist || 300) / 75);
        summaryBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <span style="color:var(--accent-cyan); font-weight:700; font-size:1.1rem;">${totalDist} meters</span>
                    <span style="color:var(--text-muted); font-size:0.8rem; margin-left:8px;">(~${estWalkMins} min walk)</span>
                </div>
                <span class="tag tag-green">${this.routeMode.toUpperCase()} ROUTE</span>
            </div>
        `;

        let html = '';
        for (let i = 0; i < path.length - 1; i++) {
            const fromNode = this.nodes[path[i]];
            const toNode = this.nodes[path[i + 1]];
            
            const edge = this.edges.find(e => 
                (e.from === path[i] && e.to === path[i + 1]) ||
                (e.to === path[i] && e.from === path[i + 1])
            );
            
            const coveredTag = edge && edge.covered ? '<span style="color:var(--accent-cyan); font-size:0.7rem;"> (Covered Walkway)</span>' : '';

            html += `
                <div class="step-card">
                    <i class="fa-solid fa-diamond-turn-right step-icon"></i>
                    <div class="step-details">
                        <div>Walk from <strong>${fromNode.name}</strong> to <strong>${toNode.name}</strong>${coveredTag}</div>
                        <div class="dist">${edge ? edge.dist : 100}m • ${toNode.zone}</div>
                    </div>
                </div>
            `;
        }

        stepsContainer.innerHTML = html;
    }

    startSimulationTicker() {
        setInterval(() => {
            // Smoothly move shuttle bus progress
            this.shuttles.forEach(shuttle => {
                shuttle.progress += 0.015;
                if (shuttle.progress >= 1.0) {
                    shuttle.progress = 0;
                    shuttle.currentStopIndex = (shuttle.currentStopIndex + 1) % (shuttle.route.length - 1);
                }
                
                // Randomize next arrival slightly for live telemetry effect
                if (shuttle.progress < 0.2 && Math.random() > 0.8) {
                    shuttle.nextArrivalEtaMins = Math.max(1, Math.floor(Math.random() * 4) + 1);
                }
            });

            this.updateShuttleUI();
            this.render();
        }, 300);
    }

    updateShuttleUI() {
        const shuttleContainer = document.getElementById('liveShuttleList');
        if (!shuttleContainer) return;

        let html = '';
        this.shuttles.forEach(shuttle => {
            const currentStop = this.nodes[shuttle.route[shuttle.currentStopIndex]];
            const nextStop = this.nodes[shuttle.route[(shuttle.currentStopIndex + 1) % shuttle.route.length]];
            
            html += `
                <div class="shuttle-card">
                    <div class="shuttle-info">
                        <h5><i class="fa-solid fa-bus-simple" style="color:var(--accent-green); margin-right:6px;"></i>${shuttle.name}</h5>
                        <p>Heading to: <strong>${nextStop ? nextStop.name : 'Terminal'}</strong></p>
                        <p style="font-size:0.7rem; color:var(--text-muted); margin-top:2px;">Load: ${shuttle.occupancy}</p>
                    </div>
                    <div class="shuttle-eta">
                        <div class="eta-val">${shuttle.nextArrivalEtaMins} min</div>
                        <div style="font-size:0.7rem; color:var(--accent-green);">LIVE GPS</div>
                    </div>
                </div>
            `;
        });
        shuttleContainer.innerHTML = html;
    }

    // Canvas Render Loop
    render() {
        if (!this.ctx || !this.canvas) return;
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;

        ctx.clearRect(0, 0, w, h);
        
        ctx.save();
        ctx.translate(this.panX, this.panY);
        ctx.scale(this.zoom, this.zoom);

        // Draw Grid Lines (Futuristic Sci-Fi Blueprint feel)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 1;
        const gridSize = 40;
        for (let x = 0; x < w; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y < h; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Draw Campus Road Graph Edges
        this.edges.forEach(edge => {
            const from = this.nodes[edge.from];
            const to = this.nodes[edge.to];
            if (!from || !to) return;

            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(to.x, to.y);
            
            ctx.strokeStyle = edge.covered ? "rgba(56, 189, 248, 0.2)" : "rgba(148, 163, 184, 0.12)";
            ctx.lineWidth = edge.covered ? 4 : 2;
            if (!edge.covered) ctx.setLineDash([6, 6]);
            else ctx.setLineDash([]);
            
            ctx.stroke();
            ctx.setLineDash([]);
        });

        // Draw Active Navigation Highlighted Path
        if (this.activePath.length > 1) {
            ctx.beginPath();
            for (let i = 0; i < this.activePath.length; i++) {
                const node = this.nodes[this.activePath[i]];
                if (i === 0) ctx.moveTo(node.x, node.y);
                else ctx.lineTo(node.x, node.y);
            }
            ctx.strokeStyle = "#38BDF8";
            ctx.lineWidth = 6;
            ctx.shadowColor = "#38BDF8";
            ctx.shadowBlur = 12;
            ctx.stroke();
            ctx.shadowBlur = 0; // reset
        }

        // Draw Moving Shuttle Buses
        this.shuttles.forEach(shuttle => {
            const from = this.nodes[shuttle.route[shuttle.currentStopIndex]];
            const to = this.nodes[shuttle.route[(shuttle.currentStopIndex + 1) % shuttle.route.length]];
            if (from && to) {
                const curX = from.x + (to.x - from.x) * shuttle.progress;
                const curY = from.y + (to.y - from.y) * shuttle.progress;

                // Outer Pulse Ring
                ctx.beginPath();
                ctx.arc(curX, curY, 14, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
                ctx.fill();

                // Bus Marker
                ctx.beginPath();
                ctx.arc(curX, curY, 8, 0, Math.PI * 2);
                ctx.fillStyle = "#10B981";
                ctx.fill();
                ctx.strokeStyle = "#FFFFFF";
                ctx.lineWidth = 2;
                ctx.stroke();

                // Bus Label
                ctx.fillStyle = "#FFFFFF";
                ctx.font = "10px sans-serif";
                ctx.fillText(shuttle.name.split(' ')[0], curX + 12, curY + 3);
            }
        });

        // Draw Campus Buildings & Nodes
        Object.values(this.nodes).forEach(node => {
            const isSelectedStart = node.id === this.selectedStartNode;
            const isSelectedEnd = node.id === this.selectedEndNode;
            const isHovered = node.id === this.hoveredNodeId;
            const isInPath = this.activePath.includes(node.id);

            let nodeColor = "#38BDF8";
            if (node.type === "residence") nodeColor = "#A855F7";
            if (node.type === "amenity") nodeColor = "#F59E0B";
            if (node.type === "transit") nodeColor = "#10B981";

            // Node Glow
            if (isSelectedStart || isSelectedEnd || isHovered) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 22, 0, Math.PI * 2);
                ctx.fillStyle = isSelectedEnd ? "rgba(239, 68, 68, 0.3)" : "rgba(56, 189, 248, 0.3)";
                ctx.fill();
            }

            // Node Body
            ctx.beginPath();
            ctx.arc(node.x, node.y, isHovered ? 14 : 11, 0, Math.PI * 2);
            ctx.fillStyle = isSelectedStart ? "#10B981" : (isSelectedEnd ? "#EF4444" : nodeColor);
            ctx.fill();
            ctx.strokeStyle = "#0B0F17";
            ctx.lineWidth = 3;
            ctx.stroke();

            // Label Text
            ctx.fillStyle = isHovered || isSelectedStart || isSelectedEnd || isInPath ? "#FFFFFF" : "#94A3B8";
            ctx.font = (isHovered || isSelectedStart || isSelectedEnd) ? "bold 12px sans-serif" : "11px sans-serif";
            ctx.fillText(node.name, node.x + 14, node.y + 4);
        });

        ctx.restore();
    }
}

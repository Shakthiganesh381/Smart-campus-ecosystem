/**
 * AuraCampus AI - Computer Vision Density & Safety Monitor Engine
 */

import { CAMPUS_DATA } from './data.js';

export class ComputerVisionEngine {
    constructor() {
        this.cameras = CAMPUS_DATA.cvCameras;
        this.activeCamId = "CAM_02";
        this.canvas = document.getElementById('cvFeedCanvas');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        
        this.initUI();
        this.startFeedSimulation();
    }

    initUI() {
        const selector = document.getElementById('cameraFeedSelect');
        if (selector) {
            selector.innerHTML = '';
            this.cameras.forEach(cam => {
                const opt = document.createElement('option');
                opt.value = cam.id;
                opt.textContent = `${cam.name} (${cam.densityLevel} Density)`;
                selector.appendChild(opt);
            });

            selector.value = this.activeCamId;
            selector.addEventListener('change', (e) => {
                this.activeCamId = e.target.value;
                this.updateCamStats();
            });
        }
        this.updateCamStats();

        // Bind Emergency SOS
        const sosBtn = document.getElementById('triggerSosBtn');
        if (sosBtn) {
            sosBtn.addEventListener('click', () => this.triggerEmergencySos());
        }
    }

    updateCamStats() {
        const cam = this.cameras.find(c => c.id === this.activeCamId) || this.cameras[0];
        const infoBox = document.getElementById('cvCamInfoDetails');
        if (infoBox) {
            infoBox.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <div>
                        <h4 style="font-size:1.1rem; font-weight:700; color:var(--text-main);">${cam.name}</h4>
                        <p style="font-size:0.8rem; color:var(--text-muted);">${cam.location} • Status: <span style="color:var(--accent-green); font-weight:600;">${cam.status}</span></p>
                    </div>
                    <span class="tag ${cam.densityLevel === 'High' ? 'tag-red' : 'tag-green'}">${cam.densityLevel.toUpperCase()} CROWD</span>
                </div>
                <div class="grid-3" style="margin-top:12px;">
                    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:10px;">
                        <span style="font-size:0.72rem; color:var(--text-muted);">PEOPLE COUNT</span>
                        <div style="font-size:1.3rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-cyan);">${cam.crowdCount}</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:10px;">
                        <span style="font-size:0.72rem; color:var(--text-muted);">ANOMALIES</span>
                        <div style="font-size:1.3rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-green);">${cam.anomaliesDetected}</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:10px;">
                        <span style="font-size:0.72rem; color:var(--text-muted);">AI CONFIDENCE</span>
                        <div style="font-size:1.3rem; font-weight:700; font-family:var(--font-mono); color:var(--accent-indigo);">98.4%</div>
                    </div>
                </div>
                <div style="margin-top:12px; font-size:0.8rem; color:var(--text-muted);">
                    <strong>Detected Objects:</strong> ${cam.detectedObjects.join(', ')}
                </div>
            `;
        }
    }

    startFeedSimulation() {
        if (!this.canvas || !this.ctx) return;
        
        const resize = () => {
            if (!this.canvas.parentElement) return;
            this.canvas.width = this.canvas.parentElement.clientWidth;
            this.canvas.height = 360;
        };
        window.addEventListener('resize', resize);
        resize();

        setInterval(() => {
            this.renderSimulatedFeed();
        }, 100);
    }

    renderSimulatedFeed() {
        if (!this.ctx || !this.canvas) return;
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        const cam = this.cameras.find(c => c.id === this.activeCamId) || this.cameras[0];

        // Background Dark Surveillance Feel
        ctx.fillStyle = "#0A0E17";
        ctx.fillRect(0, 0, w, h);

        // Grid lines simulation
        ctx.strokeStyle = "rgba(0, 255, 200, 0.05)";
        ctx.lineWidth = 1;
        for (let i = 0; i < w; i += 30) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
        }

        // Camera Feed Timestamp Overlay
        const now = new Date();
        ctx.fillStyle = "#10B981";
        ctx.font = "12px monospace";
        ctx.fillText(`LIVE STREAM [REC] • ${cam.id} • ${now.toTimeString().split(' ')[0]} • 30 FPS`, 16, 28);

        // Draw Bounding Boxes around simulated people/objects
        const boxCount = cam.densityLevel === 'High' ? 12 : 5;
        const seed = Math.floor(now.getTime() / 1000);

        for (let i = 0; i < boxCount; i++) {
            const bx = (Math.sin(seed + i * 1.5) * 0.4 + 0.5) * (w - 80) + 40;
            const by = (Math.cos(seed + i * 2.1) * 0.3 + 0.5) * (h - 100) + 50;
            const bw = 32 + (i % 3) * 6;
            const bh = 55 + (i % 2) * 10;

            ctx.strokeStyle = i % 4 === 0 ? "#38BDF8" : "#10B981";
            ctx.lineWidth = 2;
            ctx.strokeRect(bx, by, bw, bh);

            // Label tag above bounding box
            ctx.fillStyle = i % 4 === 0 ? "rgba(56, 189, 248, 0.8)" : "rgba(16, 185, 129, 0.8)";
            ctx.fillRect(bx, by - 16, 64, 16);
            ctx.fillStyle = "#000000";
            ctx.font = "bold 9px monospace";
            ctx.fillText(`Person 99%`, bx + 4, by - 4);
        }
    }

    triggerEmergencySos() {
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0'; modal.style.left = '0';
        modal.style.width = '100vw'; modal.style.height = '100vh';
        modal.style.background = 'rgba(15, 23, 42, 0.92)';
        modal.style.backdropFilter = 'blur(16px)';
        modal.style.zIndex = '9999';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';

        modal.innerHTML = `
            <div class="glass-card" style="width: 480px; text-align: center; border: 2px solid var(--accent-red); box-shadow: 0 0 40px rgba(239, 68, 68, 0.6); padding: 32px;">
                <div style="width:72px; height:72px; border-radius:50%; background:rgba(239,68,68,0.2); border:2px solid var(--accent-red); margin:0 auto 16px auto; display:flex; align-items:center; justify-content:center; color:var(--accent-red); font-size:2.2rem; animation: pulse 1.5s infinite;">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                </div>
                <h2 style="font-size:1.5rem; color:#FFF; font-weight:800;">EMERGENCY SOS ACTIVATED</h2>
                <p style="font-size:0.9rem; color:var(--text-muted); margin-top:8px;">
                    Your precise GPS Beacon coordinates (<strong style="color:var(--accent-cyan);">Node: Student Union Plaza</strong>) have been broadcast to Campus Security Dispatch.
                </p>
                <div style="margin-top:20px; padding:12px; background:rgba(255,255,255,0.04); border-radius:10px; font-size:0.85rem; text-align:left;">
                    <div>• <strong>Patrol Unit 04:</strong> Dispatched (ETA 1 min 40 sec)</div>
                    <div>• <strong>Control Center:</strong> Live CV Feeds locked to your location</div>
                    <div>• <strong>Campus Health:</strong> On standby</div>
                </div>
                <button id="dismissSosBtn" class="btn" style="margin-top:24px; background:rgba(255,255,255,0.1); color:#FFF; border:1px solid var(--border-color); width:100%;">
                    Cancel Alert (False Alarm)
                </button>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('dismissSosBtn').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    }
}

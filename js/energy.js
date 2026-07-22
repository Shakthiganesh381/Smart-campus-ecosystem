/**
 * AuraCampus AI - IoT Energy & Infrastructure Control Center Engine
 */

import { CAMPUS_DATA } from './data.js';

export class EnergyEngine {
    constructor() {
        this.telemetry = CAMPUS_DATA.energyTelemetry;
        this.renderEnergyDashboard();
    }

    renderEnergyDashboard() {
        const statsContainer = document.getElementById('energyStatsGrid');
        const buildingsContainer = document.getElementById('buildingEnergyList');
        const alertsContainer = document.getElementById('predictiveAlertsList');

        if (statsContainer) {
            const solarPct = ((this.telemetry.solarGenerationKw / this.telemetry.totalCampusLoadKw) * 100).toFixed(1);
            statsContainer.innerHTML = `
                <div class="glass-card stat-card">
                    <div class="stat-icon" style="color:var(--accent-amber); background:rgba(245, 158, 11, 0.1); border-color:rgba(245, 158, 11, 0.2);">
                        <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="stat-info">
                        <h4>SOLAR GENERATION</h4>
                        <div class="value">${this.telemetry.solarGenerationKw} kW</div>
                        <div class="sub-text" style="color:var(--accent-amber);">${solarPct}% of Campus Load</div>
                    </div>
                </div>

                <div class="glass-card stat-card">
                    <div class="stat-icon">
                        <i class="fa-solid fa-bolt"></i>
                    </div>
                    <div class="stat-info">
                        <h4>TOTAL CAMPUS LOAD</h4>
                        <div class="value">${this.telemetry.totalCampusLoadKw} kW</div>
                        <div class="sub-text">Grid Import: ${this.telemetry.gridImportKw} kW</div>
                    </div>
                </div>

                <div class="glass-card stat-card">
                    <div class="stat-icon" style="color:var(--accent-green); background:rgba(16, 185, 129, 0.1); border-color:rgba(16, 185, 129, 0.2);">
                        <i class="fa-solid fa-leaf"></i>
                    </div>
                    <div class="stat-info">
                        <h4>CARBON SAVED TODAY</h4>
                        <div class="value">${this.telemetry.carbonSavedTons} Tons</div>
                        <div class="sub-text" style="color:var(--accent-green);">Equivalent to 710 Trees</div>
                    </div>
                </div>

                <div class="glass-card stat-card">
                    <div class="stat-icon" style="color:var(--accent-purple); background:rgba(168, 85, 247, 0.1); border-color:rgba(168, 85, 247, 0.2);">
                        <i class="fa-solid fa-temperature-half"></i>
                    </div>
                    <div class="stat-info">
                        <h4>AVG CAMPUS TEMP</h4>
                        <div class="value">${this.telemetry.avgTemperatureC}°C</div>
                        <div class="sub-text" style="color:var(--text-muted);">HVAC Target: 23.0°C</div>
                    </div>
                </div>
            `;
        }

        if (buildingsContainer) {
            let html = '';
            this.telemetry.buildings.forEach(b => {
                const solarRatio = Math.min(100, Math.round((b.solarKw / b.loadKw) * 100));
                
                html += `
                    <div class="glass-card" style="margin-bottom:14px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <h4 style="font-size:1rem; font-weight:700; color:var(--text-main);">${b.name}</h4>
                                <span style="font-size:0.78rem; color:var(--text-muted);">Mode: <strong style="color:var(--accent-cyan);">${b.hvacMode}</strong> • Occupancy: ${b.occupancyPct}%</span>
                            </div>
                            <span class="tag tag-green">${b.efficiency}% EFFICIENCY</span>
                        </div>
                        
                        <div style="margin-top:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-muted); margin-bottom:4px;">
                                <span>Load: ${b.loadKw} kW</span>
                                <span>Solar Solar Yield: ${b.solarKw} kW (${solarRatio}%)</span>
                            </div>
                            <div style="width:100%; height:8px; background:rgba(255,255,255,0.06); border-radius:4px; overflow:hidden; display:flex;">
                                <div style="width:${solarRatio}%; height:100%; background:var(--accent-amber);"></div>
                                <div style="width:${100 - solarRatio}%; height:100%; background:var(--accent-indigo);"></div>
                            </div>
                        </div>

                        ${b.alert ? `
                            <div style="margin-top:10px; font-size:0.75rem; color:var(--accent-amber);">
                                <i class="fa-solid fa-clock"></i> ${b.alert}
                            </div>
                        ` : ''}
                    </div>
                `;
            });
            buildingsContainer.innerHTML = html;
        }

        if (alertsContainer) {
            let html = '';
            this.telemetry.predictiveAlerts.forEach(a => {
                html += `
                    <div style="padding:14px; background:rgba(245, 158, 11, 0.08); border-left:3px solid var(--accent-amber); border-radius:10px; margin-bottom:12px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <strong style="font-size:0.88rem; color:var(--text-main);"><i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-amber); margin-right:6px;"></i> ${a.item} (${a.building})</strong>
                            <span class="tag tag-amber">${a.status}</span>
                        </div>
                        <p style="font-size:0.8rem; color:var(--text-muted); margin-top:6px;">${a.msg}</p>
                    </div>
                `;
            });
            alertsContainer.innerHTML = html;
        }
    }
}

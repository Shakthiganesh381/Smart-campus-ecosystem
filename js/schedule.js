/**
 * AuraCampus AI - Intelligent Schedule & Smart Transit Notification Engine
 */

import { CAMPUS_DATA } from './data.js';

export class ScheduleEngine {
    constructor() {
        this.schedule = CAMPUS_DATA.studentSchedule;
        this.renderSchedule();
        this.renderNotifications();
    }

    renderSchedule() {
        const container = document.getElementById('scheduleTimelineList');
        if (!container) return;

        let html = '';
        this.schedule.forEach(item => {
            const isNextClass = item.isNext;
            const cardStyle = isNextClass ? 'border-color: var(--accent-cyan); background: rgba(56, 189, 248, 0.06);' : '';
            
            let statusTagClass = 'tag-cyan';
            if (item.status === 'Completed') statusTagClass = 'tag-green';
            if (item.status === 'Urgent Deadline') statusTagClass = 'tag-red';

            const tagsHtml = item.tags.map(t => `<span class="tag ${statusTagClass}">${t}</span>`).join(' ');

            const smartAlertHtml = item.smartAlert ? `
                <div style="margin-top:12px; padding:10px 14px; background:rgba(56, 189, 248, 0.12); border-left:3px solid var(--accent-cyan); border-radius:8px; font-size:0.82rem; color:var(--text-main);">
                    <i class="fa-solid fa-wand-magic-sparkles" style="color:var(--accent-cyan); margin-right:8px;"></i>
                    <strong>AI Context Alert:</strong> ${item.smartAlert}
                </div>
            ` : '';

            const actionBtn = item.actionRequired ? `
                <button class="btn btn-primary" style="margin-top:12px; font-size:0.78rem; padding:6px 14px;" onclick="alert('Seat Registration Confirmed for Tesla Screening!')">
                    <i class="fa-solid fa-check"></i> ${item.actionRequired}
                </button>
            ` : '';

            html += `
                <div class="glass-card" style="margin-bottom:16px; position:relative; ${cardStyle}">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div>
                            <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--accent-cyan); font-weight:600;">${item.time}</span>
                            <h3 style="font-size:1.1rem; margin-top:4px; font-weight:700; color:var(--text-main);">${item.title}</h3>
                            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:2px;">
                                <i class="fa-solid fa-location-dot" style="color:var(--accent-indigo); margin-right:6px;"></i>
                                ${item.room} • ${CAMPUS_DATA.nodes[item.locationNode]?.name || 'Campus'}
                            </p>
                        </div>
                        <div>
                            <span class="tag ${statusTagClass}">${item.status.toUpperCase()}</span>
                        </div>
                    </div>
                    
                    <div style="margin-top:12px; display:flex; align-items:center; gap:8px;">
                        ${tagsHtml}
                    </div>

                    ${smartAlertHtml}
                    ${actionBtn}
                </div>
            `;
        });

        container.innerHTML = html;
    }

    renderNotifications() {
        const notifContainer = document.getElementById('smartNotificationList');
        if (!notifContainer) return;

        const notifs = [
            {
                icon: "fa-bus",
                color: "var(--accent-green)",
                title: "Shuttle #2 Departure Warning",
                time: "2 mins ago",
                msg: "Shuttle #2 arrives at Bus Hub in 3 mins. Leave now to catch your 10:30 AM Lab!"
            },
            {
                icon: "fa-briefcase",
                color: "var(--accent-amber)",
                title: "Placement Registration Alert",
                time: "15 mins ago",
                msg: "Tesla Autonomous AI screening registration closes at 01:30 PM. 42 seats remaining."
            },
            {
                icon: "fa-temperature-arrow-up",
                color: "var(--accent-cyan)",
                title: "HVAC Eco-Optimization",
                time: "1 hr ago",
                msg: "Library 2nd Floor cooling optimized for 22.5°C based on current study room occupancy."
            }
        ];

        let html = '';
        notifs.forEach(n => {
            html += `
                <div style="display:flex; gap:14px; padding:12px; background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:12px; margin-bottom:10px;">
                    <div style="width:36px; height:36px; border-radius:10px; background:rgba(255,255,255,0.05); display:flex; align-items:center; justify-content:center; color:${n.color}; font-size:1.1rem;">
                        <i class="fa-solid ${n.icon}"></i>
                    </div>
                    <div style="flex:1;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h5 style="font-size:0.88rem; color:var(--text-main); font-weight:600;">${n.title}</h5>
                            <span style="font-size:0.72rem; color:var(--text-muted);">${n.time}</span>
                        </div>
                        <p style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${n.msg}</p>
                    </div>
                </div>
            `;
        });

        notifContainer.innerHTML = html;
    }
}

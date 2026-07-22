/**
 * AuraCampus AI - Core Controller & View Router
 */

import { CAMPUS_DATA } from './data.js';
import { CampusMapEngine } from './map.js';
import { ScheduleEngine } from './schedule.js';
import { ComputerVisionEngine } from './cv-iot.js';
import { EnergyEngine } from './energy.js';
import { AiAssistantEngine } from './ai-assistant.js';

class AppController {
    constructor() {
        this.currentRole = 'student'; // 'student' | 'admin'
        this.activeTab = 'map-view';
        
        this.initHeaderInfo();
        this.initNavigation();
        this.initRoleSwitcher();
        this.initEngines();
    }

    initHeaderInfo() {
        const info = CAMPUS_DATA.info;
        const weatherEl = document.getElementById('headerWeather');
        const studentsEl = document.getElementById('headerStudents');

        if (weatherEl) weatherEl.innerHTML = `<i class="fa-solid ${info.weather.icon}"></i> ${info.weather.temp} ${info.weather.condition}`;
        if (studentsEl) studentsEl.innerHTML = `<i class="fa-solid fa-users"></i> ${info.totalStudents.toLocaleString()} On Campus`;
    }

    initNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetViewId = item.dataset.target;
                
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                this.switchView(targetViewId);
            });
        });
    }

    switchView(viewId) {
        this.activeTab = viewId;
        const pages = document.querySelectorAll('.view-page');
        pages.forEach(p => p.classList.remove('active'));

        const targetPage = document.getElementById(viewId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Trigger map canvas resize on view switch
        if (viewId === 'map-view' && this.mapEngine) {
            setTimeout(() => this.mapEngine.initCanvas(), 50);
        }
    }

    initRoleSwitcher() {
        const roleBtn = document.getElementById('roleToggleBtn');
        if (roleBtn) {
            roleBtn.addEventListener('click', () => {
                this.currentRole = this.currentRole === 'student' ? 'admin' : 'student';
                roleBtn.innerHTML = this.currentRole === 'student' 
                    ? `<i class="fa-solid fa-user-graduate"></i> Student View` 
                    : `<i class="fa-solid fa-shield-halved" style="color:var(--accent-amber);"></i> Admin Control Mode`;
                
                // Show toast notification
                const roleMsg = this.currentRole === 'student' 
                    ? "Switched to Student Personal Assistant Mode" 
                    : "Switched to Security & Infrastructure Admin Command";
                
                this.showToast(roleMsg);
            });
        }
    }

    initEngines() {
        this.mapEngine = new CampusMapEngine('campusMapCanvas');
        this.scheduleEngine = new ScheduleEngine();
        this.cvEngine = new ComputerVisionEngine();
        this.energyEngine = new EnergyEngine();
        this.aiAssistant = new AiAssistantEngine();
    }

    showToast(msg) {
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '24px';
        toast.style.right = '24px';
        toast.style.background = 'rgba(17, 24, 39, 0.95)';
        toast.style.backdropFilter = 'blur(12px)';
        toast.style.border = '1px solid var(--accent-cyan)';
        toast.style.color = '#FFF';
        toast.style.padding = '12px 20px';
        toast.style.borderRadius = '12px';
        toast.style.fontSize = '0.88rem';
        toast.style.zIndex = '10000';
        toast.style.boxShadow = '0 0 20px rgba(56, 189, 248, 0.4)';
        toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color:var(--accent-cyan); margin-right:8px;"></i> ${msg}`;

        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// Global App Bootstrapper
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppController();
});

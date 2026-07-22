/**
 * AuraCampus AI - Conversational Campus Assistant Engine
 */

import { CAMPUS_DATA } from './data.js';

export class AiAssistantEngine {
    constructor() {
        this.intents = CAMPUS_DATA.botIntents;
        this.chatMessagesContainer = document.getElementById('chatMessagesBox');
        this.inputEl = document.getElementById('chatInputInput');
        this.sendBtn = document.getElementById('sendChatBtn');

        this.initChat();
    }

    initChat() {
        if (!this.sendBtn || !this.inputEl) return;

        this.sendBtn.addEventListener('click', () => this.handleUserSend());
        this.inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.handleUserSend();
        });

        // Quick Action Prompt Chips
        const chips = document.querySelectorAll('.chat-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                const promptText = chip.textContent.trim();
                this.inputEl.value = promptText;
                this.handleUserSend();
            });
        });
    }

    handleUserSend() {
        const query = this.inputEl.value.trim();
        if (!query) return;

        this.appendMessage('user', query);
        this.inputEl.value = '';

        // Typing Indicator Simulation
        const typingId = this.showTypingIndicator();

        setTimeout(() => {
            this.removeTypingIndicator(typingId);
            const response = this.matchResponse(query);
            this.appendMessage('bot', response);
        }, 600);
    }

    matchResponse(query) {
        const q = query.toLowerCase();
        
        for (const intent of this.intents) {
            if (intent.keywords.some(kw => q.includes(kw))) {
                return intent.reply;
            }
        }

        // Default Smart AI Response
        return `I analyzed your query: "*${query}*". Based on live campus telemetry:\n\n• **Location**: All academic & dining zones are currently operating at normal density.\n• **Transit**: Shuttles are running on schedule with 2-5 min ETAs.\n\nNeed specific navigation directions or timetable details? Just ask!`;
    }

    appendMessage(sender, text) {
        if (!this.chatMessagesContainer) return;

        const isBot = sender === 'bot';
        const msgDiv = document.createElement('div');
        msgDiv.style.display = 'flex';
        msgDiv.style.gap = '12px';
        msgDiv.style.marginBottom = '16px';
        msgDiv.style.justifyContent = isBot ? 'flex-start' : 'flex-end';

        const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');

        msgDiv.innerHTML = `
            ${isBot ? `
                <div style="width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo)); display:flex; align-items:center; justify-content:center; color:#FFF; font-size:1rem; flex-shrink:0;">
                    <i class="fa-solid fa-robot"></i>
                </div>
            ` : ''}
            
            <div style="max-width:80%; padding:14px 18px; border-radius:16px; font-size:0.9rem; line-height:1.5; ${
                isBot 
                ? 'background:rgba(255,255,255,0.05); border:1px solid var(--border-color); color:var(--text-main); border-top-left-radius:4px;' 
                : 'background:linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo)); color:#FFF; border-top-right-radius:4px;'
            }">
                ${formattedText}
            </div>
            
            ${!isBot ? `
                <div style="width:36px; height:36px; border-radius:10px; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; color:#FFF; font-size:1rem; flex-shrink:0;">
                    <i class="fa-solid fa-user"></i>
                </div>
            ` : ''}
        `;

        this.chatMessagesContainer.appendChild(msgDiv);
        this.chatMessagesContainer.scrollTop = this.chatMessagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const id = 'typing_' + Date.now();
        const msgDiv = document.createElement('div');
        msgDiv.id = id;
        msgDiv.style.display = 'flex';
        msgDiv.style.gap = '12px';
        msgDiv.style.marginBottom = '16px';
        
        msgDiv.innerHTML = `
            <div style="width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo)); display:flex; align-items:center; justify-content:center; color:#FFF; font-size:1rem;">
                <i class="fa-solid fa-robot"></i>
            </div>
            <div style="padding:14px 18px; border-radius:16px; background:rgba(255,255,255,0.05); border:1px solid var(--border-color); color:var(--text-muted); font-size:0.85rem;">
                AuraAI is thinking...
            </div>
        `;
        this.chatMessagesContainer.appendChild(msgDiv);
        this.chatMessagesContainer.scrollTop = this.chatMessagesContainer.scrollHeight;
        return id;
    }

    removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
}

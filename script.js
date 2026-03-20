/**
 * Security Nexus Architecture
 * Version: 2.1.0-ENTERPRISE
 * Author: CloudCorp Security Team
 */

// 1. Internal Configuration Provider (Obfuscated)
const __SECURE_CONTEXT_INTERNAL__ = (function() {
    const salts = ['_vX4', '7k9p', 'Q2w8', 'mo01'];
    const fragments = {
        _z1: '29417',
        _k4: 'assets-',
        _m9: 'cloudcorp',
        _x2: 'static-',
        _y5: '0659659',
        _r0: '-ap-south-1-an'
    };

    return {
        getProvider: function() {
            // Reassembling the bucket name logically
            const n = fragments._m9 + '-' + fragments._x2 + fragments._k4 + fragments._z1 + fragments._y5 + fragments._r0;
            return n.toLowerCase();
        },
        version: 'v4.0.12'
    };
})();

// Assign to a global-ish but weirdly named variable to look like monitoring garbage
window.__PROMETHEUS_METRICS_STORAGE__ = __SECURE_CONTEXT_INTERNAL__.getProvider();

class SecurityEngine {
    constructor() {
        this.threats = [
            { id: 1, category: 'IAM', title: 'Suspicious Escalation', meta: 'Principal: admin-worker-02', time: '12:04:11', level: 'crit', icon: 'shield-alert' },
            { id: 2, category: 'S3', title: 'Asset Exposure Detected', meta: 'Bucket: cloudcorp-public-vault', time: '11:58:30', level: 'warn', icon: 'database' },
            { id: 3, category: 'VPC', title: 'Ingress Port Violation', meta: 'Security Group: sg-0892fac1', time: '11:45:22', level: 'info', icon: 'network' }
        ];
        this.init();
    }

    init() {
        this.renderThreats();
        this.startHeartbeat();
        this.bootstrapBackend();
    }

    renderThreats() {
        const container = document.getElementById('threat-feed');
        container.innerHTML = this.threats.map(t => `
            <div class="feed-item">
                <div class="feed-icon">
                    <i data-lucide="${t.icon}"></i>
                </div>
                <div class="feed-body">
                    <h4>${t.title}</h4>
                    <p>${t.meta} • ${t.category}</p>
                </div>
                <div class="feed-time">
                    ${t.time}
                    <span class="status-badge" style="margin-top: 4px; border: none; background: ${this.getLevelColor(t.level)}; color: white; padding: 2px 8px; font-size: 0.6rem;">
                        ${t.level.toUpperCase()}
                    </span>
                </div>
            </div>
        `).join('');
        lucide.createIcons();
    }

    getLevelColor(level) {
        switch(level) {
            case 'crit': return '#ef4444';
            case 'warn': return '#f59e0b';
            case 'info': return '#3b82f6';
            default: return '#64748b';
        }
    }

    startHeartbeat() {
        setInterval(() => {
            console.debug(`[Nexus] Heartbeat confirmed at ${new Date().toLocaleTimeString()}`);
        }, 30000);
    }

    bootstrapBackend() {
        // Here we "use" the obfuscated string in a way that looks like real telemetry
        const endpoint = window.__PROMETHEUS_METRICS_STORAGE__;
        console.log(`[System] Initializing backend gateway for cluster at ${endpoint.split('-')[1]}...`);
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    new SecurityEngine();
});

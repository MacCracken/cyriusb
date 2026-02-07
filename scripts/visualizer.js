// Audio Visualizer Module
class AudioVisualizer {
    constructor() {
        this.canvas = document.getElementById('visualizer');
        this.ctx = this.canvas.getContext('2d');
        this.isRunning = false;
        
        this.setupCanvas();
        this.bindEvents();
    }

    setupCanvas() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.offsetWidth;
        this.canvas.height = container.offsetHeight;
    }

    bindEvents() {
        // Start visualizer when audio plays
        document.addEventListener('DOMContentLoaded', () => {
            // Wait for audio player to be initialized
            setTimeout(() => {
                if (window.audioPlayer) {
                    this.start();
                }
            }, 100);
        });
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.animate();
    }

    stop() {
        this.isRunning = false;
    }

    animate() {
        if (!this.isRunning) return;
        
        requestAnimationFrame(() => this.animate());
        
        // Get frequency data from audio player
        const frequencyData = window.audioPlayer ? window.audioPlayer.getFrequencyData() : null;
        
        this.draw(frequencyData);
    }

    draw(frequencyData) {
        const { width, height } = this.canvas;
        
        // Clear canvas with fade effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, width, height);
        
        if (!frequencyData || !window.audioPlayer || !window.audioPlayer.isPlaying) {
            // Draw idle animation
            this.drawIdleAnimation();
            return;
        }
        
        // Draw frequency bars
        this.drawFrequencyBars(frequencyData);
        
        // Draw waveform
        this.drawWaveform(frequencyData);
    }

    drawFrequencyBars(frequencyData) {
        const { width, height } = this.canvas;
        const barWidth = width / frequencyData.length * 2.5;
        let x = 0;
        
        for (let i = 0; i < frequencyData.length; i++) {
            const barHeight = (frequencyData[i] / 255) * height * 0.7;
            
            // Create gradient for bars
            const gradient = this.ctx.createLinearGradient(0, height - barHeight, 0, height);
            gradient.addColorStop(0, '#00D4FF');
            gradient.addColorStop(0.5, '#FFB800');
            gradient.addColorStop(1, '#00D4FF');
            
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(x, height - barHeight, barWidth - 2, barHeight);
            
            x += barWidth;
        }
    }

    drawWaveform(frequencyData) {
        const { width, height } = this.canvas;
        
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = '#00D4FF';
        this.ctx.beginPath();
        
        const sliceWidth = width / frequencyData.length;
        let x = 0;
        
        for (let i = 0; i < frequencyData.length; i++) {
            const v = frequencyData[i] / 128.0;
            const y = v * height / 2;
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
            
            x += sliceWidth;
        }
        
        this.ctx.stroke();
    }

    drawIdleAnimation() {
        const { width, height } = this.canvas;
        const time = Date.now() * 0.001;
        
        // Draw pulsing circles
        for (let i = 0; i < 3; i++) {
            const radius = 20 + Math.sin(time + i) * 10;
            const x = width / 4 * (i + 1);
            const y = height / 2;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${0.3 - i * 0.1})`;
            this.ctx.fill();
            
            this.ctx.strokeStyle = '#00D4FF';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        }
    }
}

// Initialize visualizer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.audioVisualizer = new AudioVisualizer();
});
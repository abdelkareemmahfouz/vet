// ==================== إدارة الرسوم البيانية ====================
// هذا الملف مخصص لتهيئة وتحديث الرسوم البيانية باستخدام Chart.js


//   ====  Develped by: abdekareem mafouz ====
// ====  01090075321 =====
// === abdelkareemmahfouz@gmail.com  ====


class DashboardCharts {
    constructor() {
        this.salesChart = null;
        this.inventoryChart = null;
    }

    /**
     * تهيئة رسم المبيعات
     * @param {string} canvasId - معرف عنصر Canvas (مثال: 'salesChart')
     * @param {object} data - بيانات الرسم { labels: [], values: [] }
     */
    initSalesChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        // تدمير الرسم القديم إذا كان موجوداً
        if (this.salesChart) {
            this.salesChart.destroy();
        }

        this.salesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels || [],
                datasets: [{
                    label: 'الإيرادات (جنيه)',
                    data: data.values || [],
                    borderColor: document.body.classList.contains('dark-theme') ? '#ffd700' : '#1877f2',
                    backgroundColor: document.body.classList.contains('dark-theme') 
                        ? 'rgba(255, 215, 0, 0.1)' 
                        : 'rgba(24, 119, 242, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: document.body.classList.contains('dark-theme') ? '#ffd700' : '#1877f2',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: document.body.classList.contains('dark-theme') ? '#ffd700' : '#1877f2'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            font: { family: 'Tajawal', size: 14 },
                            color: document.body.classList.contains('dark-theme') ? '#e9e9e9' : '#1c1e21'
                        }
                    },
                    tooltip: {
                        backgroundColor: document.body.classList.contains('dark-theme') ? '#0f3460' : '#ffffff',
                        titleColor: document.body.classList.contains('dark-theme') ? '#ffd700' : '#1877f2',
                        bodyColor: document.body.classList.contains('dark-theme') ? '#e9e9e9' : '#1c1e21',
                        borderColor: document.body.classList.contains('dark-theme') ? '#ffd700' : '#dddfe2',
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: document.body.classList.contains('dark-theme') ? '#2a2a4a' : '#dddfe2'
                        },
                        ticks: {
                            color: document.body.classList.contains('dark-theme') ? '#b0b0b0' : '#65676b'
                        }
                    },
                    y: {
                        grid: {
                            color: document.body.classList.contains('dark-theme') ? '#2a2a4a' : '#dddfe2'
                        },
                        ticks: {
                            color: document.body.classList.contains('dark-theme') ? '#b0b0b0' : '#65676b'
                        }
                    }
                }
            }
        });
    }

    /**
     * تهيئة رسم توزيع المخزون
     * @param {string} canvasId - معرف عنصر Canvas (مثال: 'inventoryChart')
     * @param {object} data - بيانات الرسم { labels: [], values: [] }
     */
    initInventoryChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.inventoryChart) {
            this.inventoryChart.destroy();
        }

        // ألوان مخصصة للوضعين
        const isDark = document.body.classList.contains('dark-theme');
        const backgroundColors = isDark 
            ? ['#ffd700', '#ffed4a', '#e6be00', '#cc9900', '#b38600']
            : ['#1877f2', '#42b72a', '#f7b731', '#fc5c65', '#a55eea'];

        this.inventoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels || [],
                datasets: [{
                    data: data.values || [],
                    backgroundColor: backgroundColors,
                    borderColor: isDark ? '#1a1a2e' : '#ffffff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { family: 'Tajawal', size: 13 },
                            color: isDark ? '#e9e9e9' : '#1c1e21',
                            padding: 15
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return `${label}: ${value} جنيه (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    /**
     * تحديث بيانات الرسم البياني
     * @param {string} chartType - 'sales' أو 'inventory'
     * @param {object} newData - البيانات الجديدة
     */
    updateChart(chartType, newData) {
        const chart = chartType === 'sales' ? this.salesChart : this.inventoryChart;
        if (!chart) return;

        chart.data.labels = newData.labels;
        chart.data.datasets[0].data = newData.values;
        chart.update();
    }

    /**
     * إعادة تهيئة الألوان عند تبديل الثيم
     */
    refreshThemes() {
        if (this.salesChart) {
            const isDark = document.body.classList.contains('dark-theme');
            const dataset = this.salesChart.data.datasets[0];
            dataset.borderColor = isDark ? '#ffd700' : '#1877f2';
            dataset.backgroundColor = isDark ? 'rgba(255, 215, 0, 0.1)' : 'rgba(24, 119, 242, 0.1)';
            dataset.pointBackgroundColor = isDark ? '#ffd700' : '#1877f2';
            dataset.pointHoverBorderColor = isDark ? '#ffd700' : '#1877f2';
            
            // تحديث ألوان النصوص والمحاور
            this.salesChart.options.plugins.legend.labels.color = isDark ? '#e9e9e9' : '#1c1e21';
            this.salesChart.options.scales.x.ticks.color = isDark ? '#b0b0b0' : '#65676b';
            this.salesChart.options.scales.y.ticks.color = isDark ? '#b0b0b0' : '#65676b';
            this.salesChart.options.scales.x.grid.color = isDark ? '#2a2a4a' : '#dddfe2';
            this.salesChart.options.scales.y.grid.color = isDark ? '#2a2a4a' : '#dddfe2';
            
            this.salesChart.update();
        }

        if (this.inventoryChart) {
            const isDark = document.body.classList.contains('dark-theme');
            const dataset = this.inventoryChart.data.datasets[0];
            dataset.backgroundColor = isDark 
                ? ['#ffd700', '#ffed4a', '#e6be00', '#cc9900', '#b38600']
                : ['#1877f2', '#42b72a', '#f7b731', '#fc5c65', '#a55eea'];
            dataset.borderColor = isDark ? '#1a1a2e' : '#ffffff';
            
            this.inventoryChart.options.plugins.legend.labels.color = isDark ? '#e9e9e9' : '#1c1e21';
            
            this.inventoryChart.update();
        }
    }
}

// إنشاء نسخة عامة للاستخدام
const dashboardCharts = new DashboardCharts();
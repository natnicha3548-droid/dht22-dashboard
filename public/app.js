// Fetch sensor data every 5 seconds and update Chart.js graph

let chart;

// สร้างกราฟ
function initChart() {
    const ctx = document.getElementById('sensorChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'อุณหภูมิ (°C)',
                    data: [],
                    borderColor: 'rgb(255, 99, 132)',
                    backgroundColor: 'rgba(255, 99, 132, 0.1)',
                    yAxisID: 'y'
                },
                {
                    label: 'ความชื้น (%)',
                    data: [],
                    borderColor: 'rgb(54, 162, 235)',
                    backgroundColor: 'rgba(54, 162, 235, 0.1)',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'อุณหภูมิ (°C)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'ความชื้น (%)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// ดึงข้อมูลจาก API
async function fetchData() {
    try {
        const response = await fetch('/api/sensor');
        const data = await response.json();

        if (data.length > 0) {
            // อัปเดตค่าปัจจุบัน
            const latest = data[data.length - 1];
            document.getElementById('current-temp').textContent =
                latest.temperature.toFixed(1) + ' °C';
            document.getElementById('current-humidity').textContent =
                latest.humidity.toFixed(1) + ' %';

            // อัปเดตกราฟ
            chart.data.labels = data.map(d => {
                const date = new Date(d.timestamp);
                return date.toLocaleTimeString('th-TH', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
            });

            chart.data.datasets[0].data = data.map(d => d.temperature);
            chart.data.datasets[1].data = data.map(d => d.humidity);
            chart.update();
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// เริ่มต้น
initChart();
fetchData();
setInterval(fetchData, 5000); // อัปเดตทุก 5 วินาที
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ChannelChart = ({ data }) => {
    const chartData = {
        labels: ['Chat', 'Email', 'Social'],
        datasets: [
            {
                label: 'Interactions',
                data: [data.chat || 0, data.email || 0, data.social || 0],
                backgroundColor: 'rgba(79, 70, 229, 0.8)', // primary-color
                borderRadius: 4,
                hoverBackgroundColor: 'rgba(67, 56, 202, 1)', // primary-hover
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return ` ${context.parsed.y} interactions`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0, // Show integers only
                    font: { family: "'Inter', sans-serif" }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: { font: { family: "'Inter', sans-serif" } },
                grid: {
                    display: false
                }
            }
        }
    };

    return (
        <div className="card h-full" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 className="card-title">Interactions by Channel</h3>
            <div style={{ position: 'relative', height: '280px', width: '100%', flex: 1, marginTop: '1rem' }}>
                <Bar data={chartData} options={options} />
            </div>
        </div>
    );
};

export default ChannelChart;

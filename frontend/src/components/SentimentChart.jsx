import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const SentimentChart = ({ data }) => {
    const chartData = {
        labels: ['Positive', 'Negative', 'Neutral'],
        datasets: [
            {
                data: [data.positive || 0, data.negative || 0, data.neutral || 0],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)', // positive
                    'rgba(239, 68, 68, 0.8)',   // negative
                    'rgba(156, 163, 175, 0.8)'  // neutral
                ],
                borderColor: [
                    '#ffffff',
                    '#ffffff',
                    '#ffffff'
                ],
                borderWidth: 2,
                hoverOffset: 4
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    font: {
                        family: "'Inter', sans-serif"
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        let label = context.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            label += context.parsed;
                        }
                        return label;
                    }
                }
            }
        },
    };

    return (
        <div className="card h-full" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 className="card-title">Sentiment Distribution</h3>
            <div style={{ position: 'relative', height: '250px', width: '100%', flex: 1, paddingBottom: '1rem' }}>
                <Pie data={chartData} options={options} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                Total Interactions: <span style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '1.1rem' }}>{data.total_interactions || 0}</span>
            </div>
        </div>
    );
};

export default SentimentChart;

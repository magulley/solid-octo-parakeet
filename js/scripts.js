const categories = [
    {
        title: 'Temperature Changes',
        stats: [
            ['Global', '+1.2°C'],
            ['Ocean', '+0.88°C'],
            ['Arctic', '+3.1°C'],
            ['Land', '+1.59°C'],
            ['Sea', '+0.88°C']
        ]
    },
    {
        title: 'Continental Temperature Records',
        stats: [
            ['Africa', '48.8°C'],
            ['Asia', '53.9°C'],
            ['Europe', '48.8°C'],
            ['North America', '56.7°C'],
            ['South America', '48.9°C'],
            ['Australia', '50.7°C'],
            ['Antarctica', '18.3°C']
        ]
    },
    {
        title: 'Average Temperatures',
        stats: [
            ['2023', '14.98°C'],
            ['2016', '14.81°C'],
            ['July', '16.95°C'],
            ['January', '12.20°C']
        ]
    },
    {
        title: 'Warming Thresholds and Scenarios',
        stats: [
            ['Limit', '1.5°C'],
            ['Scenario', '2.0°C']
        ]
    },
    {
        title: 'Carbon Dioxide and Emissions',
        stats: [
            ['Atmospheric CO₂', '417 ppm'],
            ['Emissions', '36.8 billion tons']
        ]
    }
];

document.getElementById('numbers').innerHTML = categories.map(category => `
    <div class="stat-group">
        <h3>${category.title}</h3>
        <dl class="stat-list">
            ${category.stats.map(([label, value]) => `
                <div class="stat-item">
                    <dt>${label}</dt>
                    <dd>${value}</dd>
                </div>
            `).join('')}
        </dl>
    </div>
`).join('');

let timer;

function flash(message) {
    const box = document.getElementById('feedback');
    box.textContent = message;
    box.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => {
        box.hidden = true;
    }, 1800);
}
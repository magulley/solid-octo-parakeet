
const categories = [
    {
        title: 'Temperature Changes',
        stats: [
            ['Global', '+1.2°C'],
            ['Ocean', '+0.88°C'],
            ['Arctic', '+3.1°C'],
            ['Land', '+1.59°C']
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

/* Numerical Information */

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

/* General Feedback */

function flash(message, element) {
    const box = document.getElementById('feedback');

    if (!box || !element) {
        return;
    }

    const container = element.closest('nav, article, .final-wall');

    if (container) {
        container.appendChild(box);
    } else {
        element.insertAdjacentElement('afterend', box);
    }

    box.hidden = false;
    box.textContent = message;
}

/* Household Water Error */

function showWaterError(event) {
    event.preventDefault();

    const gallons = document.getElementById('gallons');
    const liters = document.getElementById('liters');
    const error = document.getElementById('water-error');

    gallons.removeAttribute('aria-invalid');
    liters.removeAttribute('aria-invalid');

    const invalidFields = [gallons, liters].filter(
        input => input.value.trim() === '' || !input.validity.valid
    );

    if (invalidFields.length > 0) {
        invalidFields.forEach(input => {
            input.setAttribute('aria-invalid', 'true');
        });

        error.textContent = '⚠ Error: Enter a valid, nonnegative amount in both fields.';
    } else {
        error.textContent = '⚠ Error: The calculation could not be completed.';
    }

    error.hidden = false;
}

document.addEventListener('DOMContentLoaded', function () {
    
    const colors = {
        primary: '#00A6A6',
        secondary: '#75B9BE',
        accent: '#F2C14E',
        danger: '#F87060',
        dark: '#3A3A3D',
        light: '#EFEFEF'
    };

    const defaultTooltipOptions = {
        plugins: {
            tooltip: {
                callbacks: {
                    title: function(tooltipItems) {
                        const item = tooltipItems[0];
                        let label = item.chart.data.labels[item.dataIndex];
                        if (Array.isArray(label)) {
                          return label.join(' ');
                        } else {
                          return label;
                        }
                    }
                }
            }
        }
    };

    function wrapLabel(label) {
        const maxLength = 16;
        if (typeof label !== 'string' || label.length <= maxLength) {
            return label;
        }
        const words = label.split(' ');
        const lines = [];
        let currentLine = '';
        words.forEach(word => {
            if ((currentLine + ' ' + word).trim().length > maxLength) {
                lines.push(currentLine.trim());
                currentLine = word;
            } else {
                currentLine = (currentLine + ' ' + word).trim();
            }
        });
        if (currentLine) {
            lines.push(currentLine.trim());
        }
        return lines;
    }

    const populacaoCtx = document.getElementById('populacaoChart');
    if(populacaoCtx) {
        new Chart(populacaoCtx, {
            type: 'bar',
            data: {
                labels: ['Censo 2010', 'Estimativa 2019'],
                datasets: [{
                    label: 'População',
                    data: [176424, 235647],
                    backgroundColor: [colors.secondary, colors.primary],
                    borderColor: [colors.secondary, colors.primary],
                    borderWidth: 1
                }]
            },
            options: {
                ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return (value / 1000) + 'k';
                            }
                        }
                    }
                },
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    const pibPerCapitaCtx = document.getElementById('pibPerCapitaChart');
    if(pibPerCapitaCtx) {
        new Chart(pibPerCapitaCtx, {
            type: 'line',
            data: {
                labels: ['2016', '2021'],
                datasets: [{
                    label: 'PIB per Capita (R$)',
                    data: [39288.71, 65948.14],
                    fill: true,
                    backgroundColor: 'rgba(242, 193, 78, 0.2)',
                    borderColor: colors.accent,
                    tension: 0.1,
                    pointBackgroundColor: colors.accent,
                    pointRadius: 5
                }]
            },
            options: {
                 ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                 scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000).toFixed(0) + 'k';
                            }
                        }
                    }
                },
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    const pibComparativoCtx = document.getElementById('pibComparativoChart');
    if(pibComparativoCtx) {
         new Chart(pibComparativoCtx, {
            type: 'bar',
            data: {
                labels: ['Rio Verde', 'Média Brasil'],
                datasets: [{
                    label: 'PIB per Capita (R$)',
                    data: [65948.14, 42893.72],
                    backgroundColor: [colors.accent, colors.secondary],
                    borderColor: [colors.accent, colors.secondary],
                    borderWidth: 1
                }]
            },
            options: {
                 ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                 scales: {
                    y: {
                        beginAtZero: true,
                         ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000).toFixed(0) + 'k';
                            }
                        }
                    }
                },
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    const rendaCtx = document.getElementById('rendaChart');
    if(rendaCtx){
        new Chart(rendaCtx, {
            type: 'doughnut',
            data: {
                labels: ['População com até 1/2 salário mínimo', 'Demais faixas de renda'],
                datasets: [{
                    data: [30, 70],
                    backgroundColor: [colors.danger, colors.light],
                    borderColor: ['#FFFFFF'],
                    borderWidth: 2
                }]
            },
            options: {
                ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    const orcamentoCtx = document.getElementById('orcamentoChart');
    if(orcamentoCtx){
        const originalLabels = ['Total de Receitas Brutas Realizadas', 'Total de Despesas Brutas Empenhadas'];
        const wrappedLabels = originalLabels.map(wrapLabel);

        new Chart(orcamentoCtx, {
            type: 'bar',
            data: {
                labels: wrappedLabels,
                datasets: [{
                    label: 'Valor (R$)',
                    data: [2257621598.94, 2331299920.90],
                    backgroundColor: [colors.primary, colors.danger],
                    borderColor: [colors.primary, colors.danger],
                    borderWidth: 1
                }]
            },
            options: {
                ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000000000).toFixed(2) + ' Bi';
                            }
                        }
                    }
                },
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    const receitasExternasCtx = document.getElementById('receitasExternasChart');
    if(receitasExternasCtx){
        new Chart(receitasExternasCtx, {
            type: 'doughnut',
            data: {
                labels: ['Receitas de Fontes Externas', 'Receitas Próprias'],
                datasets: [{
                    data: [56.3, 43.7],
                    backgroundColor: [colors.secondary, colors.primary],
                    borderColor: ['#FFFFFF'],
                    borderWidth: 2
                }]
            },
            options: {
                ...defaultTooltipOptions,
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    ...defaultTooltipOptions.plugins,
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                         ...defaultTooltipOptions.plugins.tooltip,
                        callbacks: {
                             ...defaultTooltipOptions.plugins.tooltip.callbacks,
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += context.parsed + '%';
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
    }

});
export const normalizeTimestamp = (rawTs) => {
    if(!rawTs) {
        return 'Missing Timestamp';
    }

    const numericTs = Number(rawTs);
    let dateObj;

    if (!Number.isNaN(numericTs)) {
        dateObj = new Date(numericTs < 1e12 ? numericTs * 1000 : numericTs);
    } else {
        dateObj = new Date(rawTs);
    }

    return Number.isNaN(dateObj.getTime())
        ? `Invalid (${rawTs})` : dateObj.toISOString();
};

export const getEventSummary = (event) => {
    if (!event) return 'Network event: Unknown';
    console.log(event);
    switch (event.event_type) {
        case 'alert':
            return 'Security alert detected';

        case 'dns':
            return 'DNS related event';

        case 'http':
            return 'HTTP related event';

        case 'flow':
            return 'Flow related event';

        case 'fileinfo':
            return 'File related event';

        case 'ssh':
            return 'SSH related event';

        case 'anomaly':
            return 'Anomaly related event';

        default:
            return `Network event: ${event.event_type || 'Unknown'}`;
    }
};


export const getSeverityDetails = (severity) => {
    const severityData = {
        1: {
            label: 'Critical',
            color: 'error'
        },
        2: {
            label: 'High',
            color: 'warning'
        },
        3: {
            label: 'Low',
            color: 'yellow-darken-3'
        }
    };

    return severityData[severity] || {
        label: 'Unknown',
        color: 'info'
    };
};


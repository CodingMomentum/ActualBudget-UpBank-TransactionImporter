const minimist = require('minimist')
const minimistOptions = require('minimist-options');

const availableParams = minimistOptions({
    "server-url": {
        type: 'string',
        alias: 's',
        default: 'http://localhost:5006'
    },
    "cron-schedule": {
        type: 'string',
        alias: 'c',
        default: '0 * * * *'
    },
    "timezone-offset": {
        type: 'number',
        alias: 'o',
        default: 0
    },
    "sync-start": {
        type: 'string',
        alias: 't',
        default: new Date().toISOString()
    },
    "budget-id": {
        type: 'string',
        alias: 'b',
        default: ''
    },
    "run-once": {
        type: 'boolean',
        alias: 'O',
        default: false
    },
    accounts: {
        type: 'array',
        alias: 'a',
        default: []
    },
    categories: 'boolean',
    "create": {
        type: 'boolean',
        alias: 'C',
        default: false
    },
    // Special option for positional arguments (`_` in minimist)
    arguments: 'string'
});

module.exports = minimist(process.argv.slice(2), availableParams);

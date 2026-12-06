'use strict';

const { showFor, unwrapData } = require('./shared');

const RESOURCE = 'tool';

const LANGUAGE_DESCRIPTION =
  'The language of names, descriptions and answers, for example en (the default), es or pt. A language the tools do not speak is answered in English.';

const toolOperations = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: [RESOURCE] } },
    options: [
      {
        name: 'Get Many',
        value: 'getAll',
        action: 'Get many free tools',
        description: 'List the free tools, each with its slug and the input it takes',
        routing: {
          request: { method: 'GET', url: '/tools' },
          // GET /tools answers { data: { tools: [...] } }: one item for each tool
          output: { postReceive: [{ type: 'rootProperty', properties: { property: 'data.tools' } }] },
        },
      },
      {
        name: 'Run',
        value: 'run',
        action: 'Run a free tool',
        description: 'Run one free tool with its input. No credits are used.',
        routing: {
          request: { method: 'POST', url: '=/tools/{{ encodeURIComponent($parameter.toolSlug) }}/run' },
          output: { postReceive: [unwrapData] },
        },
      },
    ],
    default: 'getAll',
  },
];

const toolFields = [
  {
    displayName: 'Tool Slug',
    name: 'toolSlug',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'word-counter',
    description: 'The slug of the tool, as "Get Many" answers it',
    displayOptions: showFor(RESOURCE, ['run']),
  },
  {
    displayName: 'Input (JSON)',
    name: 'input',
    type: 'json',
    default: '{}',
    description: 'The fields of the tool, as its input_schema in "Get Many" describes them',
    displayOptions: showFor(RESOURCE, ['run']),
    routing: {
      send: {
        type: 'body',
        property: 'input',
        value: '={{ typeof $value === "string" ? JSON.parse($value || "{}") : $value }}',
      },
    },
  },
  {
    displayName: 'Options',
    name: 'runOptions',
    type: 'collection',
    placeholder: 'Add Option',
    default: {},
    displayOptions: showFor(RESOURCE, ['run']),
    options: [
      {
        displayName: 'Language',
        name: 'lang',
        type: 'string',
        default: '',
        placeholder: 'en',
        description: LANGUAGE_DESCRIPTION,
        routing: { send: { type: 'body', property: 'lang', value: '={{ $value }}' } },
      },
    ],
  },
  {
    displayName: 'Options',
    name: 'listOptions',
    type: 'collection',
    placeholder: 'Add Option',
    default: {},
    displayOptions: showFor(RESOURCE, ['getAll']),
    options: [
      {
        displayName: 'Language',
        name: 'lang',
        type: 'string',
        default: '',
        placeholder: 'en',
        description: LANGUAGE_DESCRIPTION,
        routing: { send: { type: 'query', property: 'lang', value: '={{ $value }}' } },
      },
    ],
  },
];

module.exports = { toolFields, toolOperations };

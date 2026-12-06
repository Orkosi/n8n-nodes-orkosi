'use strict';

const { pagingFields, showFor, unwrapData } = require('./shared');

const RESOURCE = 'task';

const PRIORITIES = [
  { name: 'Critical', value: 'critical' },
  { name: 'High', value: 'high' },
  { name: 'Low', value: 'low' },
  { name: 'Medium', value: 'medium' },
];

const taskOperations = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: [RESOURCE] } },
    options: [
      {
        name: 'Cancel',
        value: 'cancel',
        action: 'Cancel a task',
        description: 'Cancel a task that has not finished',
        routing: {
          request: { method: 'DELETE', url: '=/tasks/{{ $parameter.taskId }}' },
          output: { postReceive: [unwrapData] },
        },
      },
      {
        name: 'Create',
        value: 'create',
        action: 'Create a task',
        description: 'Create a task on a product. A task spends credits when it runs.',
        routing: { request: { method: 'POST', url: '/tasks' }, output: { postReceive: [unwrapData] } },
      },
      {
        name: 'Get',
        value: 'get',
        action: 'Get a task',
        description: 'Get one task by its ID, with its status',
        routing: {
          request: { method: 'GET', url: '=/tasks/{{ $parameter.taskId }}' },
          output: { postReceive: [unwrapData] },
        },
      },
      {
        name: 'Get Many',
        value: 'getAll',
        action: 'Get many tasks',
        description: 'List the tasks of the workspace',
        routing: { request: { method: 'GET', url: '/tasks' }, output: { postReceive: [unwrapData] } },
      },
    ],
    default: 'getAll',
  },
];

const taskFields = [
  {
    displayName: 'Task ID',
    name: 'taskId',
    type: 'number',
    required: true,
    default: 0,
    description: 'The number of the task',
    displayOptions: showFor(RESOURCE, ['get', 'cancel']),
  },
  {
    displayName: 'Product',
    name: 'product',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'my-product',
    description: 'The product the task belongs to: its ID or its slug',
    displayOptions: showFor(RESOURCE, ['create']),
    routing: { send: { type: 'body', property: 'product_id', value: '={{ $value }}' } },
  },
  {
    displayName: 'Title',
    name: 'title',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'Add a contact page with a form',
    description: 'What to build or change, in one line, up to 500 characters',
    displayOptions: showFor(RESOURCE, ['create']),
    routing: { send: { type: 'body', property: 'title', value: '={{ $value }}' } },
  },
  {
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    displayOptions: showFor(RESOURCE, ['create']),
    options: [
      {
        displayName: 'Description',
        name: 'description',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        description: 'The details of the task, in plain words',
        routing: { send: { type: 'body', property: 'description', value: '={{ $value }}' } },
      },
      {
        displayName: 'Output Type',
        name: 'output_type',
        type: 'string',
        default: '',
        placeholder: 'text',
        description: 'The kind of output expected. Text when left out.',
        routing: { send: { type: 'body', property: 'output_type', value: '={{ $value }}' } },
      },
      {
        displayName: 'Priority',
        name: 'priority',
        type: 'options',
        default: 'medium',
        options: PRIORITIES,
        routing: { send: { type: 'body', property: 'priority', value: '={{ $value }}' } },
      },
      {
        displayName: 'Type',
        name: 'type',
        type: 'string',
        default: '',
        description: 'The type of the task',
        routing: { send: { type: 'body', property: 'type', value: '={{ $value }}' } },
      },
      {
        displayName: 'Worker Tier',
        name: 'worker_tier',
        type: 'string',
        default: '',
        description: 'The worker tier, by its slug or its level 1 to 4. The tier of the product when left out.',
        routing: { send: { type: 'body', property: 'worker_tier', value: '={{ $value }}' } },
      },
    ],
  },
  ...pagingFields(RESOURCE, 'getAll'),
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filter',
    default: {},
    displayOptions: showFor(RESOURCE, ['getAll']),
    options: [
      {
        displayName: 'Assignee',
        name: 'assignee',
        type: 'string',
        default: '',
        description: 'Only the tasks of this assignee',
        routing: { send: { type: 'query', property: 'assignee', value: '={{ $value }}' } },
      },
      {
        displayName: 'Priority',
        name: 'priority',
        type: 'options',
        default: 'medium',
        options: PRIORITIES,
        routing: { send: { type: 'query', property: 'priority', value: '={{ $value }}' } },
      },
      {
        displayName: 'Product',
        name: 'product_id',
        type: 'string',
        default: '',
        description: 'Only the tasks of this product: its ID or its slug',
        routing: { send: { type: 'query', property: 'product_id', value: '={{ $value }}' } },
      },
      {
        displayName: 'Status',
        name: 'status',
        type: 'string',
        default: '',
        placeholder: 'in_progress',
        description: 'Only the tasks in this status, for example todo, in_progress, review or done',
        routing: { send: { type: 'query', property: 'status', value: '={{ $value }}' } },
      },
    ],
  },
];

module.exports = { taskFields, taskOperations };

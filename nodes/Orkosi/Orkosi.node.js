'use strict';

// The Orkosi node for n8n, in the declarative style: every operation is a route of the Orkosi public API
// (https://orkosi.com/api/v1/public, described at https://orkosi.com/api/v1/public/openapi.json) and n8n makes
// the request itself. Plain JavaScript: this file is what n8n loads, there is no build step.

const { unwrapData } = require('./descriptions/shared');
const { productFields, productOperations } = require('./descriptions/product');
const { taskFields, taskOperations } = require('./descriptions/task');
const { socialPostFields, socialPostOperations } = require('./descriptions/socialPost');
const { toolFields, toolOperations } = require('./descriptions/tool');

const accountOperations = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['account'] } },
    options: [
      {
        name: 'Get',
        value: 'get',
        action: 'Get the account',
        description: 'Get the workspace, its plan, the scopes of the key and the credit balance',
        routing: { request: { method: 'GET', url: '/me' }, output: { postReceive: [unwrapData] } },
      },
    ],
    default: 'get',
  },
];

class Orkosi {
  constructor() {
    this.description = {
      displayName: 'Orkosi',
      name: 'orkosi',
      icon: 'file:orkosi.svg',
      group: ['transform'],
      version: 1,
      subtitle: '={{ $parameter["operation"] + ": " + $parameter["resource"] }}',
      description: 'Build, run and follow products on Orkosi: products, tasks, social posts and free tools',
      defaults: { name: 'Orkosi' },
      inputs: ['main'],
      outputs: ['main'],
      usableAsTool: true,
      credentials: [{ name: 'orkosiApi', required: true }],
      requestDefaults: {
        baseURL: '={{ $credentials.baseUrl.replace(/\\/+$/, "") }}',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      },
      properties: [
        {
          displayName: 'Resource',
          name: 'resource',
          type: 'options',
          noDataExpression: true,
          options: [
            { name: 'Account', value: 'account' },
            { name: 'Free Tool', value: 'tool' },
            { name: 'Product', value: 'product' },
            { name: 'Social Post', value: 'socialPost' },
            { name: 'Task', value: 'task' },
          ],
          default: 'product',
        },
        ...accountOperations,
        ...productOperations,
        ...productFields,
        ...taskOperations,
        ...taskFields,
        ...socialPostOperations,
        ...socialPostFields,
        ...toolOperations,
        ...toolFields,
      ],
    };
  }
}

module.exports = { Orkosi };

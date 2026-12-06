'use strict';

const { pagingFields, showFor, unwrapData } = require('./shared');

const RESOURCE = 'product';

const productOperations = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: [RESOURCE] } },
    options: [
      {
        name: 'Create',
        value: 'create',
        action: 'Create a product',
        description: 'Create a product in the workspace',
        routing: { request: { method: 'POST', url: '/products' }, output: { postReceive: [unwrapData] } },
      },
      {
        name: 'Get',
        value: 'get',
        action: 'Get a product',
        description: 'Get one product by its ID',
        routing: {
          request: { method: 'GET', url: '=/products/{{ encodeURIComponent($parameter.productId) }}' },
          output: { postReceive: [unwrapData] },
        },
      },
      {
        name: 'Get Many',
        value: 'getAll',
        action: 'Get many products',
        description: 'List the products of the workspace',
        routing: { request: { method: 'GET', url: '/products' }, output: { postReceive: [unwrapData] } },
      },
    ],
    default: 'getAll',
  },
];

const productFields = [
  {
    displayName: 'Product ID',
    name: 'productId',
    type: 'string',
    required: true,
    default: '',
    placeholder: '0b6f1c1e-5a0e-4c5b-9d57-2f1f5a1d9c11',
    description: 'The ID of the product, as "Get Many" answers it',
    displayOptions: showFor(RESOURCE, ['get']),
  },
  {
    displayName: 'Name',
    name: 'name',
    type: 'string',
    required: true,
    default: '',
    description: 'The name of the product, 2 to 200 characters',
    displayOptions: showFor(RESOURCE, ['create']),
    routing: { send: { type: 'body', property: 'name', value: '={{ $value }}' } },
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
        displayName: 'App Type',
        name: 'app_type',
        type: 'string',
        default: '',
        placeholder: 'web',
        description: 'What is built: web (the default), mobile or api',
        routing: { send: { type: 'body', property: 'app_type', value: '={{ $value }}' } },
      },
      {
        displayName: 'Description',
        name: 'description',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        description: 'What the product is, in plain words, up to 5000 characters',
        routing: { send: { type: 'body', property: 'description', value: '={{ $value }}' } },
      },
      {
        displayName: 'Plan Features',
        name: 'plan_features',
        type: 'multiOptions',
        default: [],
        description:
          'The features picked for the product. A product starts free; one that would start on a paid plan is added in the Orkosi app instead.',
        options: [
          { name: 'Ads', value: 'ads' },
          { name: 'Blog', value: 'blog' },
          { name: 'Email', value: 'email' },
          { name: 'Hosting', value: 'hosting' },
          { name: 'Phone', value: 'phone' },
          { name: 'Radar', value: 'radar' },
          { name: 'SEO', value: 'seo' },
          { name: 'Social', value: 'social' },
        ],
        routing: { send: { type: 'body', property: 'plan_features', value: '={{ $value }}' } },
      },
      {
        displayName: 'Product Type',
        name: 'product_type',
        type: 'string',
        default: '',
        placeholder: 'saas',
        description: 'The kind of product, for example saas, informational or shopify',
        routing: { send: { type: 'body', property: 'product_type', value: '={{ $value }}' } },
      },
      {
        displayName: 'Slug',
        name: 'slug',
        type: 'string',
        default: '',
        placeholder: 'my-product',
        description: 'Lower-case letters, digits and hyphens. Derived from the name when left out.',
        routing: { send: { type: 'body', property: 'slug', value: '={{ $value }}' } },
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
        displayName: 'Status',
        name: 'status',
        type: 'options',
        default: 'active',
        options: [
          { name: 'Active', value: 'active' },
          { name: 'Archived', value: 'archived' },
          { name: 'Paused', value: 'paused' },
        ],
        routing: { send: { type: 'query', property: 'status', value: '={{ $value }}' } },
      },
    ],
  },
];

module.exports = { productFields, productOperations };

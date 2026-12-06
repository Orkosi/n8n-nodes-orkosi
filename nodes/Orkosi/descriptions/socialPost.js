'use strict';

const { LIST_OF_STRINGS, pagingFields, showFor, unwrapData } = require('./shared');

const RESOURCE = 'socialPost';

const socialPostOperations = [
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
        action: 'Create a social post',
        description: 'Create a post: a draft, a scheduled post, or one published now',
        routing: { request: { method: 'POST', url: '/social/posts' }, output: { postReceive: [unwrapData] } },
      },
      {
        name: 'Get Many',
        value: 'getAll',
        action: 'Get many social posts',
        description: 'List the posts of the workspace, newest first',
        routing: { request: { method: 'GET', url: '/social/posts' }, output: { postReceive: [unwrapData] } },
      },
      {
        name: 'Publish',
        value: 'publish',
        action: 'Publish a social post',
        description: 'Publish a post now. It becomes public and spends credits for each network.',
        routing: {
          request: { method: 'POST', url: '=/social/posts/{{ $parameter.postId }}/publish' },
          output: { postReceive: [unwrapData] },
        },
      },
    ],
    default: 'getAll',
  },
];

const socialPostFields = [
  {
    displayName: 'Post ID',
    name: 'postId',
    type: 'number',
    typeOptions: { minValue: 1 },
    required: true,
    default: 1,
    description: 'The number of the post',
    displayOptions: showFor(RESOURCE, ['publish']),
  },
  {
    displayName: 'Platforms',
    name: 'platforms',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'x, linkedin',
    description:
      'The networks the post goes to, separated by commas, as the Orkosi API names them (x, linkedin, instagram, facebook and others)',
    displayOptions: showFor(RESOURCE, ['create']),
    routing: { send: { type: 'body', property: 'platforms', value: LIST_OF_STRINGS } },
  },
  {
    displayName: 'Text',
    name: 'content',
    type: 'string',
    typeOptions: { rows: 4 },
    default: '',
    description: 'The text of the post. A post needs text or media.',
    displayOptions: showFor(RESOURCE, ['create']),
    routing: { send: { type: 'body', property: 'content', value: '={{ $value || undefined }}' } },
  },
  {
    displayName:
      'Without "Scheduled At", "Add to Queue" or "Publish Now" the post is a draft and nothing becomes public',
    name: 'draftNotice',
    type: 'notice',
    default: '',
    displayOptions: showFor(RESOURCE, ['create']),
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
        displayName: 'Account IDs',
        name: 'account_ids',
        type: 'string',
        default: '',
        placeholder: '12, 34',
        description:
          'Pin the account of a network, by its number, separated by commas. The first active account of each network when left out.',
        routing: {
          send: {
            type: 'body',
            property: 'account_ids',
            value: '={{ String($value).split(",").map((part) => Number(part.trim())).filter((id) => id > 0) }}',
          },
        },
      },
      {
        displayName: 'Add to Queue',
        name: 'add_to_queue',
        type: 'boolean',
        default: false,
        description: 'Whether to schedule the post at the next free posting time of the workspace',
        routing: { send: { type: 'body', property: 'add_to_queue', value: '={{ $value }}' } },
      },
      {
        displayName: 'Campaign Tag',
        name: 'campaign_tag',
        type: 'string',
        default: '',
        description: 'A label of your own, up to 100 characters',
        routing: { send: { type: 'body', property: 'campaign_tag', value: '={{ $value }}' } },
      },
      {
        displayName: 'First Comment',
        name: 'first_comment',
        type: 'string',
        default: '',
        description: 'A comment posted under the post, on the networks that allow it',
        routing: { send: { type: 'body', property: 'first_comment', value: '={{ $value }}' } },
      },
      {
        displayName: 'Hashtags',
        name: 'hashtags',
        type: 'string',
        default: '',
        placeholder: 'launch, buildinpublic',
        description: 'Separated by commas, without the #. Added after the text.',
        routing: { send: { type: 'body', property: 'hashtags', value: LIST_OF_STRINGS } },
      },
      {
        displayName: 'Link URL',
        name: 'link_url',
        type: 'string',
        default: '',
        placeholder: 'https://example.com',
        description: 'A link the post carries',
        routing: { send: { type: 'body', property: 'link_url', value: '={{ $value }}' } },
      },
      {
        displayName: 'Media URLs',
        name: 'media',
        type: 'string',
        typeOptions: { rows: 2 },
        default: '',
        placeholder: 'https://example.com/picture.png',
        description:
          'Pictures and videos, up to 20, each at a public https address the networks can download, separated by commas or new lines',
        routing: {
          send: {
            type: 'body',
            property: 'media',
            value:
              '={{ String($value).split(/[\\n,]/).map((part) => part.trim()).filter(Boolean).map((url) => ({ url })) }}',
          },
        },
      },
      {
        displayName: 'Product Slug',
        name: 'product_slug',
        type: 'string',
        default: '',
        description: 'The slug of the product the post is about',
        routing: { send: { type: 'body', property: 'product_slug', value: '={{ $value }}' } },
      },
      {
        displayName: 'Publish Now',
        name: 'publish_now',
        type: 'boolean',
        default: false,
        description:
          'Whether to publish the post in this call. It becomes public and spends credits for each network. Not together with "Scheduled At".',
        routing: { send: { type: 'body', property: 'publish_now', value: '={{ $value }}' } },
      },
      {
        displayName: 'Scheduled At',
        name: 'scheduled_at',
        type: 'string',
        default: '',
        placeholder: '2027-01-15T09:00:00Z',
        description: 'When the post goes out: a date and time in the future, in ISO 8601 with its time zone',
        routing: { send: { type: 'body', property: 'scheduled_at', value: '={{ $value }}' } },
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
        displayName: 'From',
        name: 'from',
        type: 'string',
        default: '',
        placeholder: '2027-01-01T00:00:00Z',
        description: 'Only the posts from this date and time on, in ISO 8601',
        routing: { send: { type: 'query', property: 'from', value: '={{ $value }}' } },
      },
      {
        displayName: 'Product Slug',
        name: 'product',
        type: 'string',
        default: '',
        description: 'Only the posts about this product',
        routing: { send: { type: 'query', property: 'product', value: '={{ $value }}' } },
      },
      {
        displayName: 'Status',
        name: 'status',
        type: 'string',
        default: '',
        placeholder: 'scheduled',
        description: 'Only the posts in this status, for example draft, scheduled or published',
        routing: { send: { type: 'query', property: 'status', value: '={{ $value }}' } },
      },
      {
        displayName: 'To',
        name: 'to',
        type: 'string',
        default: '',
        placeholder: '2027-01-31T23:59:59Z',
        description: 'Only the posts up to this date and time, in ISO 8601',
        routing: { send: { type: 'query', property: 'to', value: '={{ $value }}' } },
      },
    ],
  },
];

module.exports = { socialPostFields, socialPostOperations };

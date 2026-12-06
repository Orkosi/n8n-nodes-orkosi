'use strict';

// Pieces every resource of the Orkosi node uses. The public API answers { data: ... } for one record and
// { data: [...], page } for a list; a list takes ?limit (1 to 200) and ?offset.

const PAGE_SIZE = 100;

/** The answer of one record: the object under "data". */
const unwrapData = { type: 'rootProperty', properties: { property: 'data' } };

/** Shows a field only for one resource and some of its operations. */
function showFor(resource, operations) {
  return { show: { resource: [resource], operation: operations } };
}

/** The "Return All" and "Limit" fields of a list operation that pages with ?limit and ?offset. */
function pagingFields(resource, operation) {
  return [
    {
      displayName: 'Return All',
      name: 'returnAll',
      type: 'boolean',
      default: false,
      description: 'Whether to return all results or only up to a given limit',
      displayOptions: showFor(resource, [operation]),
      routing: {
        send: { paginate: '={{ $value }}' },
        operations: {
          pagination: {
            type: 'offset',
            properties: { limitParameter: 'limit', offsetParameter: 'offset', pageSize: PAGE_SIZE, type: 'query' },
          },
        },
      },
    },
    {
      displayName: 'Limit',
      name: 'limit',
      type: 'number',
      typeOptions: { minValue: 1, maxValue: 200 },
      default: 50,
      description: 'Max number of results to return',
      displayOptions: { show: { resource: [resource], operation: [operation], returnAll: [false] } },
      routing: { send: { type: 'query', property: 'limit', value: '={{ $value }}' } },
    },
  ];
}

/** A text field whose value is a list separated by commas or new lines, sent as an array of strings. */
const LIST_OF_STRINGS = '={{ String($value).split(/[\\n,]/).map((part) => part.trim()).filter(Boolean) }}';

module.exports = { LIST_OF_STRINGS, pagingFields, showFor, unwrapData };

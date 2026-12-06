'use strict';

// The Orkosi API key for n8n. A key starts with ak_ and is created in the Orkosi app under Integrations, API.
// It is sent as "Authorization: Bearer <key>" on every request of the Orkosi node.

class OrkosiApi {
  constructor() {
    this.name = 'orkosiApi';
    this.displayName = 'Orkosi API';
    this.documentationUrl = 'https://orkosi.com/docs/public-api';
    this.properties = [
      {
        displayName: 'API Key',
        name: 'apiKey',
        type: 'string',
        typeOptions: { password: true },
        required: true,
        default: '',
        placeholder: 'ak_...',
        description: 'Created in the Orkosi app under Integrations, API',
      },
      {
        displayName: 'Base URL',
        name: 'baseUrl',
        type: 'string',
        default: 'https://orkosi.com/api/v1/public',
        description: 'The address of the Orkosi public API. Change it only when Orkosi support asks you to.',
      },
    ];
    this.authenticate = {
      type: 'generic',
      properties: { headers: { Authorization: '=Bearer {{ $credentials.apiKey }}' } },
    };
    // "Test" in n8n: GET /me answers 200 with a valid key and 401 without one
    this.test = {
      request: { baseURL: '={{ $credentials.baseUrl.replace(/\\/+$/, "") }}', url: '/me' },
    };
  }
}

module.exports = { OrkosiApi };

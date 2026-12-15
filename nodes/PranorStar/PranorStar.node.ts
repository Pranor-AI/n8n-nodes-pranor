import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow'

export class PranorStar implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Pranor Star',
    name: 'pranorStar',
    icon: { light: 'file:pranorStar.svg', dark: 'file:pranorStar.dark.svg' },
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: 'Ask a model running on your own Pranor Star server',
    defaults: { name: 'Pranor Star' },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    usableAsTool: true,
    credentials: [{ name: 'pranorStarApi', required: true }],
    requestDefaults: { baseURL: '={{$credentials.baseUrl}}', headers: { 'Content-Type': 'application/json' } },
    properties: [
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        default: 'ask',
        options: [
          {
            name: 'Ask a Model',
            value: 'ask',
            action: 'Ask a model',
            routing: { request: { method: 'POST', url: '/chat/completions', body: { messages: '={{ [ ...($parameter.additionalOptions?.system ? [{ role: "system", content: $parameter.additionalOptions.system }] : []), { role: "user", content: $parameter["prompt"] } ] }}' } } },
          },
          { name: 'List Models', value: 'models', action: 'List models', routing: { request: { method: 'GET', url: '/models' } } },
        ],
      },
      { displayName: 'Prompt', name: 'prompt', type: 'string', typeOptions: { rows: 4 }, default: '', required: true, displayOptions: { show: { operation: ['ask'] } } },
      {
        displayName: 'Additional Options',
        name: 'additionalOptions',
        type: 'collection',
        placeholder: 'Add Option',
        default: {},
        displayOptions: { show: { operation: ['ask'] } },
        options: [
          { displayName: 'Instructions', name: 'system', type: 'string', typeOptions: { rows: 2 }, default: '', description: 'Optional: how the model should answer' },
          { displayName: 'Model', name: 'model', type: 'string', default: '', description: 'A name from List Models. Empty uses the server default.', routing: { send: { type: 'body', property: 'model', value: '={{ $value || undefined }}' } } },
        ],
      },
    ],
  }
}

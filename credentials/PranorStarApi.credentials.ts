import type { IAuthenticateGeneric, Icon, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow'

export class PranorStarApi implements ICredentialType {
  name = 'pranorStarApi'
  displayName = 'Pranor Star API'
  icon: Icon = { light: 'file:../nodes/PranorStar/pranorStar.svg', dark: 'file:../nodes/PranorStar/pranorStar.dark.svg' }
  documentationUrl = 'https://github.com/Pranor-AI/n8n-nodes-pranor#credentials'
  properties: INodeProperties[] = [
    { displayName: 'Base URL', name: 'baseUrl', type: 'string', default: 'http://127.0.0.1:7444/v1', required: true, description: 'Your server address ending in /v1' },
    { displayName: 'API Key', name: 'apiKey', type: 'string', typeOptions: { password: true }, default: '', required: true },
  ]
  authenticate: IAuthenticateGeneric = { type: 'generic', properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } } }
  test: ICredentialTestRequest = { request: { baseURL: '={{$credentials.baseUrl}}', url: '/models' } }
}

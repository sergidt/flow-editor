// src/app/data/initial-data.ts
import { WorkflowNode } from './workflow.schema';

// Funció per generar IDs únics d'exemple
const uniqueId = (prefix: string) => `${prefix}-${Math.random().toString(36).substring(2, 9)}`;

export const COMPLEX_WORKFLOW: WorkflowNode = {
  id: uniqueId('root'),
  name: 'Orquestració Principal de Serveis',
  type: 'PIPELINE',
  data: {},
  children: [
    {
      id: uniqueId('task'),
      name: '1. Autenticar Usuari',
      type: 'TASK',
      data: { endpoint: '/auth' }
    },
    {
      id: uniqueId('cond'),
      name: '2. Analitzar Puntuació de Risc',
      type: 'CONDITION',
      data: { variable: 'user.riskScore' },
      branches: [
        {
          label: 'RISC ALT (Score > 80)',
          children: [
            {
              id: uniqueId('task'),
              name: '2.1. Bloqueig Manual',
              type: 'TASK',
              data: {}
            }
          ]
        },
        {
          label: 'RISC MITJÀ (Score 40-80)',
          children: [
            {
              id: uniqueId('pipe'),
              name: '2.2. Sub-Flux de Verificació',
              type: 'PIPELINE',
              data: {},
              children: [ // <- INICI DE LA RECURSIVITAT
                {
                  id: uniqueId('task'),
                  name: '2.2.1. Sol·licitar 2FA',
                  type: 'TASK',
                  data: {}
                },
                {
                  id: uniqueId('cond-2'),
                  name: '2.2.2. 2FA Correcte?',
                  type: 'CONDITION',
                  data: { variable: '2fa.success' },
                  branches: [
                    {
                      label: 'OK',
                      children: [
                        { id: uniqueId('task'), name: '2.2.2.1. Continuar', type: 'TASK', data: {} }
                      ]
                    },
                    {
                      label: 'FAIL',
                      children: [
                        { id: uniqueId('task'), name: '2.2.2.2. Tancar Sessió', type: 'TASK', data: {} }
                      ]
                    }
                  ] // <- FINAL DE LA RECURSIVITAT
                }
              ]
            }
          ]
        },
        {
          label: 'RISC BAIX (ELSE)',
          children: [
            {
              id: uniqueId('task'),
              name: '2.3. Accés Directe',
              type: 'TASK',
              data: {}
            }
          ]
        }
      ]
    },
    {
      id: uniqueId('task'),
      name: '3. Finalitzar Processament',
      type: 'TASK',
      data: {}
    }
  ]
};
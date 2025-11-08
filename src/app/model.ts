// src/app/models/node.model.ts

/**
 * Defineix els diferents tipus de nodes que pot contenir el nostre Workflow.
 * - TASK: Una acció simple (e.g., 'Enviar Email').
 * - CONDITION: Una bifurcació (e.g., 'IF/ELSE').
 * - PIPELINE: Un contenidor que executa una seqüència de nodes (el node arrel o un sub-flux).
 */
export type NodeType = 'TASK' | 'CONDITION' | 'PIPELINE';

/**
 * Interfície principal que defineix un Node del Workflow.
 * Aquesta estructura permet la recursivitat mitjançant la propietat 'children'.
 */
export interface WorkflowNode {
  id: string; // Identificador únic del node
  name: string; // Nom visible (e.g., 'Verificar Usuari')
  type: NodeType; // Tipus de node
  
  // Dades específiques segons el tipus (e.g., per a TASK, el nom de la funció a executar)
  data: any; 

  // ********* LA CLAU DE LA RECURSIVITAT *********
  // El node pot contenir altres nodes (sub-fluxos)
  children?: WorkflowNode[]; 

  // Camps opcionals específics per a CONDICIONS
  condition?: string; // Només per a 'CONDITION': la condició lògica (e.g., 'user.isPremium')
  trueBranch?: WorkflowNode[]; // Només per a 'CONDITION': el sub-flux si es compleix
  falseBranch?: WorkflowNode[]; // Només per a 'CONDITION': el sub-flux si no es compleix
}

// src/app/models/node.model.ts

// ... (WorkflowNode i altres definicions anteriors es mantenen)

/**
 * Defineix l'estructura d'una Branca dins d'un node CONDITION.
 * Cada branca té una etiqueta (per a la lògica) i un array de nodes fills (recursivitat).
 */
export interface ConditionalBranch {
    // Etiqueta que defineix la condició d'aquesta branca (e.g., 'Valor < 100', 'ELSE')
    label: string; 
    // La llista de nodes a executar en aquesta branca (Recursivitat!)
    children: WorkflowNode[]; 
  }
  
  // Actualització de la Interfície WorkflowNode (només la part de CONDITION):
 // export interface WorkflowNode {
      // ... (id, name, type, data es mantenen)
  
      // Per al tipus 'CONDITION': Array de branques condicionals.
  //    branches?: ConditionalBranch[]; 
      
      // Eliminem les propietats antigues:
  //    condition?: never; 
  //    trueBranch?: never;
  //    falseBranch?: never;
  //}

// Exemple de dades inicials (Arbre d'exemple)
export const INITIAL_WORKFLOW: WorkflowNode = {
  id: 'root-001',
  name: 'Flux Principal de Comanda',
  type: 'PIPELINE',
  data: {},
  children: [
    {
      id: 'task-001',
      name: 'Validar Estoc',
      type: 'TASK',
      data: { api: '/api/check-stock' }
    },
    {
      id: 'cond-001',
      name: 'Comprovar Estatus Premium',
      type: 'CONDITION',
      data: {},
      condition: 'user.isPremium',
      trueBranch: [
        {
          id: 'task-002',
          name: 'Aplicar Descompte Premium',
          type: 'TASK',
          data: { discount: 0.15 }
        }
      ],
      falseBranch: [
        {
          id: 'pipeline-001',
          name: 'Flux de Seguiment Estàndard',
          type: 'PIPELINE',
          data: {},
          children: [
            {
              id: 'task-003',
              name: 'Enviar Email de Confirmació',
              type: 'TASK',
              data: { template: 'standard-confirm' }
            }
          ]
        }
      ]
    }
  ]
};
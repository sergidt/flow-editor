// src/app/models/workflow.schema.ts
import { z } from 'zod';

// Necessitem declarar l'esquema principal amb 'let' per permetre la recursivitat
export type WorkflowNodeSchemaType = z.ZodSchema<any>;
let WorkflowNodeSchema: WorkflowNodeSchemaType;

// --- 1. Definició de Branques Condicionals ---
const ConditionalBranchSchema = z.object({
  label: z.string().min(1, 'L\'etiqueta de la branca condicional és obligatòria (e.g., IF, ELSE, ELSIF).'),
  // CLAU RECURSIVA: La llista de fills és un array del node principal (lazy)
  children: z.array(z.lazy((): WorkflowNodeSchemaType => WorkflowNodeSchema))
            .min(1, 'La branca condicional ha de contenir almenys un node.'),
});


// --- 2. Esquemes de Tipus de Node ---

// Node TASK (Fulla sense recursivitat)
const TaskNodeSchema = z.object({
  id: z.string().uuid("L'ID ha de ser un UUID vàlid."),
  name: z.string().min(1, 'El nom de la TAREA és obligatori.'),
  type: z.literal('TASK'),
  data: z.record(z.any()).optional(), // Dades genèriques (configuració)
  // Ens assegurem que no tinguin camps de recursivitat innecessaris
  branches: z.undefined().optional(), 
  children: z.undefined().optional(),
});

// Node CONDITION (Recursivitat per branques)
const ConditionNodeSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'El nom de la CONDICIÓ és obligatori.'),
  type: z.literal('CONDITION'),
  data: z.record(z.any()).optional(),
  // Array de branques condicionals, mínim 2
  branches: z.array(ConditionalBranchSchema)
             .min(2, 'Una CONDICIÓ ha de tenir almenys dues branques (p. ex., IF i ELSE).'),
  children: z.undefined().optional(),
});

// Node PIPELINE (Recursivitat per seqüència)
const PipelineNodeSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'El nom del PIPELINE és obligatori.'),
  type: z.literal('PIPELINE'),
  data: z.record(z.any()).optional(),
  // Array de fills seqüencials
  children: z.array(z.lazy((): WorkflowNodeSchemaType => WorkflowNodeSchema)).optional(),
  branches: z.undefined().optional(),
});


// --- 3. Unió i Exportació ---

WorkflowNodeSchema = z.union([
  TaskNodeSchema,
  ConditionNodeSchema,
  PipelineNodeSchema
]) as WorkflowNodeSchemaType;

// Exportem l'esquema per a validació i inferim el tipus TS
export { WorkflowNodeSchema };
export type WorkflowNode = z.infer<typeof WorkflowNodeSchema>;
export type ConditionalBranch = z.infer<typeof ConditionalBranchSchema>;
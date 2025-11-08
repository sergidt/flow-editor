// src/app/components/workflow-editor/workflow-editor.component.ts
import { Component, OnInit } from '@angular/core';
import { WorkflowNode, INITIAL_WORKFLOW } from './model';
import { WorkflowNodeComponent } from './workflow-node.component';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-workflow-editor',
  standalone: true,
  imports: [WorkflowNodeComponent, JsonPipe],
  template: `
    <h2>🛠️ Editor Visual de Fluxos de Treball</h2>
    <app-workflow-node [node]="workflowRoot"></app-workflow-node>
    <hr>
    <h3>JSON Serialitzat del Workflow (Sortida)</h3>
    <pre>{{ serializedWorkflow | json }}</pre>
  `,
  styles: [`
    h2 { margin-top: 0; }
    pre { background-color: #eee; padding: 10px; border-radius: 4px; overflow-x: auto; }
  `]
})
export class WorkflowEditorComponent implements OnInit {
  workflowRoot!: WorkflowNode;
  serializedWorkflow: string = '';

  ngOnInit() {
    // Carregar la definició inicial del flux
    this.workflowRoot = INITIAL_WORKFLOW;
    this.serializeWorkflow();
  }

  // Funció per serialitzar el model a JSON per a l'emmagatzematge
  serializeWorkflow() {
    // La recursivitat és inherent al JSON.stringify
    this.serializedWorkflow = JSON.stringify(this.workflowRoot, null, 2);
  }

  // NOTA: En un projecte real, aquí afegiries la lògica per afegir/eliminar nodes,
  // la qual cosa actualitzaria 'workflowRoot' i cridaria 'serializeWorkflow()'.
}
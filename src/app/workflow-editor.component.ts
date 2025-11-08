// src/app/components/workflow-editor/workflow-editor.component.ts
import { Component, OnInit } from '@angular/core';
import { WorkflowNode, WorkflowNodeSchema } from './workflow.schema';
import { COMPLEX_WORKFLOW } from './initial-data';
import { WorkflowNodeComponent } from './workflow-node.component';
import { CommonModule, JsonPipe } from '@angular/common';
import { ZodError } from 'zod';

@Component({
  selector: 'app-workflow-editor',
  standalone: true,
  imports: [WorkflowNodeComponent, CommonModule, JsonPipe],
  template: `
    <h2>🛠️ Editor de Fluxos Recursius (Zod + Multi-Branca)</h2>
    
    <div *ngIf="validationErrors.length > 0" class="alert-error">
      <h3>⚠️ Errors de Validació (Zod):</h3>
      <ul>
        <li *ngFor="let error of validationErrors">{{ error }}</li>
      </ul>
    </div>

    <div class="workflow-container">
        <app-workflow-node [node]="workflowRoot"></app-workflow-node>
    </div>
    <hr>
    
    <button (click)="validateWorkflow()">Validar i Serialitzar amb Zod</button>
    <h3>JSON Serialitzat (Validat)</h3>
    <pre>{{ serializedWorkflow }}</pre>
  `,
  styles: [`
    .workflow-container { padding: 20px; border: 1px solid #ddd; background: #fafafa; }
    .alert-error { border: 2px solid #dc3545; background-color: #f8d7da; color: #721c24; padding: 10px; margin-bottom: 15px; border-radius: 4px; }
    pre { background-color: #eee; padding: 10px; border-radius: 4px; overflow-x: auto; }
    button { padding: 10px 20px; background-color: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer; margin-bottom: 20px; }
  `]
})
export class WorkflowEditorComponent implements OnInit {
  workflowRoot!: WorkflowNode;
  serializedWorkflow: string = 'Premeu Validar per veure el JSON.';
  validationErrors: string[] = [];

  ngOnInit() {
    this.workflowRoot = COMPLEX_WORKFLOW;
    this.validateWorkflow(); // Validació inicial en carregar
  }

  validateWorkflow() {
    try {
      // Intentem validar i parsejar l'estructura completa amb Zod
      const validatedNode = WorkflowNodeSchema.parse(this.workflowRoot);
      
      this.validationErrors = [];
      this.serializedWorkflow = JSON.stringify(validatedNode, null, 2);
      
    } catch (e) {
      if (e instanceof ZodError) {
        // Mapegem els errors de Zod
        this.validationErrors = e.issues.map(issue => 
          `[${issue.path.join('.')}] Error: ${issue.message}`
        );
        this.serializedWorkflow = 'ERROR DE VALIDACIÓ. Vegeu els missatges anteriors.';
      } else {
        this.validationErrors = ['Error desconegut durant la validació.'];
        this.serializedWorkflow = 'ERROR';
      }
    }
  }
}
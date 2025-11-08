// src/app/components/workflow-node/workflow-node.component.ts
import { Component, Input } from '@angular/core';
import { WorkflowNode, NodeType } from './model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workflow-node',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="workflow-node" [ngClass]="nodeType.toLowerCase()">
  
  <header>
    <span class="node-icon">{{ nodeType === 'TASK' ? '⚙️' : (nodeType === 'CONDITION' ? '❓' : '➡️') }}</span>
    <span class="node-name">{{ node.name }}</span>
  </header>

  <div *ngIf="checkOptimization()" class="optimization-tip">
    {{ checkOptimization() }}
  </div>

  <div class="node-children-wrapper">

    <ng-container *ngIf="nodeType === 'PIPELINE' && node.children">
      <div *ngFor="let child of node.children" class="pipeline-step">
        <div class="connector-line"></div> <app-workflow-node [node]="child"></app-workflow-node> 
      </div>
    </ng-container>

    <ng-container *ngIf="nodeType === 'CONDITION' && node.branches">
      
      <div class="condition-check">
        **Decisió** ({{ node.data?.variable || 'Variable' }}):
      </div>

      <div class="condition-split-multi">
        
        <div class="branch-multi" 
             *ngFor="let branch of node.branches" 
             [ngClass]="{'else-branch': branch.label.toLowerCase().includes('else')}">
             
          <div class="branch-label">{{ branch.label }}</div>
          
          <div class="branch-content">
            <div *ngFor="let child of branch.children" class="branch-step">
              <div class="connector-arrow"></div> <app-workflow-node [node]="child"></app-workflow-node> 
            </div>
          </div>
        </div>
        
      </div>
      
    </ng-container>
    
  </div>

</div>
`,
  styles: [`
  /* src/app/components/workflow-node/workflow-node.component.css */

.workflow-node {
    border: 1px solid #ccc;
    padding: 15px;
    margin: 10px 0;
    border-radius: 8px;
    position: relative;
    max-width: fit-content;
}

.task { border: 2px solid #007bff; background-color: #e6f2ff; }
.pipeline { border: 2px solid #28a745; background-color: #e6ffe6; }
.condition { border: 2px solid #ffc107; background-color: #fff8e6; } 

.workflow-node header { /* ... (Sense canvis) ... */ }

/* --- 1. PIPELINE Connectors (Vertical) --- */
.pipeline-step {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.connector-line {
    width: 2px;
    height: 30px; 
    background-color: #aaa;
}

/* --- 2. CONDITION Connectors (Multi-Branca) --- */
.condition-check {
    text-align: center;
    font-weight: bold;
    margin-bottom: 15px;
}

.condition-split-multi {
    display: flex;
    justify-content: space-around;
    align-items: flex-start;
    padding: 10px 0;
    gap: 15px; /* Espai entre branques */
}

.branch-multi {
    flex: 1 1 0; /* Distribució igualitària de l'espai disponible */
    min-width: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid #ffc107;
    border-radius: 4px;
}

.branch-label {
    padding: 5px;
    font-weight: bold;
    width: 100%;
    text-align: center;
    background-color: #ffc107;
    color: black;
    box-sizing: border-box;
}

.else-branch .branch-label {
    background-color: #dc3545; /* Color diferent per l'ELSE */
    color: white;
}

/* FLETXA DESCENDENT */
.connector-arrow {
    width: 2px;
    height: 20px;
    background-color: #aaa;
    position: relative;
    margin: 5px 0;
}
.connector-arrow::after {
    content: '▼';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.7em;
    color: #aaa;
}
    `]
})
export class WorkflowNodeComponent {
    @Input({ required: true }) node!: WorkflowNode;

    nodeType: 'TASK' | 'CONDITION' | 'PIPELINE' = 'TASK';
  
    ngOnInit(): void {
      // Inicialitzem el tipus
      this.nodeType = this.node.type;
    }
  
    // Exemple d'Optimització (Element Trencador)
    checkOptimization(): string | null {
      if (this.nodeType === 'PIPELINE' && this.node.children && this.node.children.length > 5) {
        return '⚠️ Alt nivell d\'anidament. Considera fer-ne un sub-flux reutilitzable.';
      }
      return null;
    }
  }
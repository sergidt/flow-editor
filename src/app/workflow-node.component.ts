// src/app/components/workflow-node/workflow-node.component.ts
import { Component, Input } from '@angular/core';
import { WorkflowNode, NodeType } from './model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workflow-node',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="workflow-node" [ngClass]="node.type.toLowerCase()">
  
  <header>
    <span class="node-icon">{{ node.type === 'TASK' ? '⚙️' : (node.type === 'CONDITION' ? '❓' : '➡️') }}</span>
    <span class="node-name">{{ node.name }}</span>
    <button class="expand-btn" title="Zoom In">🔍</button>
  </header>

  <div *ngIf="checkOptimization()" class="optimization-tip">
    {{ checkOptimization() }}
  </div>

  <div class="node-children-wrapper">

    <ng-container *ngIf="node.type === 'PIPELINE' && node.children">
      <div *ngFor="let child of node.children" class="pipeline-step">
        <div class="connector-line"></div> <app-workflow-node [node]="child"></app-workflow-node> </div>
    </ng-container>

    <ng-container *ngIf="node.type === 'CONDITION'">
      
      <div class="condition-check">
        **IF:** ({{ node.condition }})
      </div>

      <div class="condition-split">
        <div class="branch true-branch">
          <div class="branch-label">✔️ TRUE</div>
          <div class="branch-content" *ngIf="node.trueBranch">
            <div *ngFor="let child of node.trueBranch" class="branch-step">
              <div class="connector-arrow"></div> <app-workflow-node [node]="child"></app-workflow-node> </div>
          </div>
        </div>

        <div class="branch false-branch">
          <div class="branch-label">❌ FALSE</div>
          <div class="branch-content" *ngIf="node.falseBranch">
            <div *ngFor="let child of node.falseBranch" class="branch-step">
              <div class="connector-arrow"></div> <app-workflow-node [node]="child"></app-workflow-node> </div>
          </div>
        </div>
      </div>
      
    </ng-container>
    
  </div>

</div>
`,
  styles: [`
   /* src/app/components/workflow-node/workflow-node.component.css (ACTUALITZAT) */

.workflow-node {
    border: 1px solid #ccc;
    padding: 15px;
    margin: 10px 0; /* Marges ajustats */
    border-radius: 8px;
    background-color: #f9f9f9;
    position: relative;
    /* Centra el node respecte al seu pare si és part d'un flux lineal */
    max-width: fit-content; 
}
.task { border: 2px solid #007bff; background-color: #e6f2ff; }
.pipeline { border: 2px solid #28a745; background-color: #e6ffe6; }
.condition { 
    border: 2px solid #ffc107; 
    background-color: #fff8e6;
    /* La condició es visualitza com un rombe o bifurcació */
    padding: 10px 20px; 
} 

.workflow-node header { /* ... (sense canvis) */ }
.optimization-tip { /* ... (sense canvis) */ }

/* Línia de connexió VERTICAL per a PIPELINE */
.pipeline-step {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.connector-line {
    width: 2px;
    height: 30px; /* Llargada de la línia entre nodes */
    background-color: #aaa;
}

/* Estils de Bifurcació CONDITIONAL */

.condition-check {
    text-align: center;
    font-weight: bold;
    color: #6d4200;
    margin-bottom: 15px;
}

.condition-split {
    display: flex;
    justify-content: space-around;
    padding: 10px 0;
    position: relative;
    /* Dibuixa la línia horizontal de connexió sota el node CONDITION */
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 5%;
        width: 90%;
        height: 2px;
        background-color: #ffc107;
        z-index: 1;
    }
}

.branch {
    width: 45%; /* Espai per a les dues branques */
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
}

.branch-label {
    padding: 5px;
    font-size: 0.9em;
    font-weight: bold;
    z-index: 2; /* Assegura que l'etiqueta està sobre la línia */
}
.true-branch .branch-label { background-color: #28a745; color: white; border-radius: 4px 4px 0 0; }
.false-branch .branch-label { background-color: #dc3545; color: white; border-radius: 4px 4px 0 0; }

.branch-content {
    border: 1px solid #ddd;
    border-top: none;
    padding: 10px;
    margin-top: -1px; /* Per solapar amb l'etiqueta */
    width: 100%;
    box-sizing: border-box;
}

/* FLETXA DESCENDENT (connector-arrow) */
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

  /**
   * Mètode per a l'auto-optimització (exemple trencador):
   * Analitza la complexitat i la profunditat.
   */
  checkOptimization(): string | null {
    if (this.node.type === 'PIPELINE' && this.node.children && this.node.children.length > 5) {
      return '⚠️ Alt nivell d\'anidament. Considera modularitzar el sub-flux.';
    }
    if (this.node.type === 'CONDITION' && (!this.node.falseBranch || this.node.falseBranch.length === 0)) {
      return '💡 Condició sense branca ELSE. És intencional?';
    }
    return null;
  }
}
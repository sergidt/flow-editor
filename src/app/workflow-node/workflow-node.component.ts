// src/app/components/workflow-node/workflow-node.component.ts
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkflowNode } from '../workflow.schema'; // Utilitzem el tipus inferit per Zod

@Component({
  selector: 'app-workflow-node',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './workflow-node.component.html',
  styleUrls: ['./workflow-node.component.scss']
})
export class WorkflowNodeComponent implements OnInit {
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
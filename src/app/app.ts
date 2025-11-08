import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorkflowEditorComponent } from "./workflow-editor.component";

@Component({
  selector: 'app-root',
  imports: [ WorkflowEditorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('workflow-editor');
}

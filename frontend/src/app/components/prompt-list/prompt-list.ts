import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PromptService } from '../../services/prompt';
import { Prompt } from '../../models/prompt';

@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-list.html',
  styleUrl: './prompt-list.css'
})
export class PromptList implements OnInit {
  prompts: Prompt[] = [];
  loading = true;

  constructor(private promptService: PromptService) {}

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (data) => {
        this.prompts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to fetch prompts', err);
        this.loading = false;
      }
    });
  }

  getComplexityBadgeClass(comp: number): string {
    if (comp <= 3) return 'badge-low';
    if (comp <= 7) return 'badge-medium';
    return 'badge-high';
  }

  getComplexityLabel(comp: number): string {
    if (comp <= 3) return 'Low';
    if (comp <= 7) return 'Medium';
    return 'High';
  }
}

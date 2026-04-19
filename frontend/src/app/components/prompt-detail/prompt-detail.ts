import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PromptService } from '../../services/prompt';
import { Prompt } from '../../models/prompt';

@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-detail.html',
  styleUrl: './prompt-detail.css'
})
export class PromptDetail implements OnInit {
  prompt: Prompt | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private promptService: PromptService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.promptService.getPrompt(id).subscribe({
        next: (data) => {
          this.prompt = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load prompt details';
          this.loading = false;
        }
      });
    }
  }

  getComplexityBadgeClass(comp: number): string {
    if (comp <= 3) return 'badge-low';
    if (comp <= 7) return 'badge-medium';
    return 'badge-high';
  }
}

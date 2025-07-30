import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      *ngIf="show" 
      class="notification notification--{{ type }}"
      [class.notification--visible]="show">
      <div class="notification__content">
        <span class="notification__message">{{ message }}</span>
        <button 
          *ngIf="dismissible" 
          class="notification__close" 
          (click)="dismiss()">
          ×
        </button>
      </div>
    </div>
  `,
  styles: [`
    .notification {
      position: fixed;
      top: 20px;
      right: 20px;
      max-width: 400px;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

      &--visible {
        transform: translateX(0);
      }

      &--success {
        background: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
      }

      &--error {
        background: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
      }

      &--warning {
        background: #fff3cd;
        color: #856404;
        border: 1px solid #ffeaa7;
      }

      &--info {
        background: #d1ecf1;
        color: #0c5460;
        border: 1px solid #bee5eb;
      }
    }

    .notification__content {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .notification__message {
      flex: 1;
      margin-right: 12px;
      font-size: 14px;
      line-height: 1.4;
    }

    .notification__close {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: background-color 0.2s ease;

      &:hover {
        background: rgba(0, 0, 0, 0.1);
      }
    }

    @media (max-width: 480px) {
      .notification {
        top: 10px;
        right: 10px;
        left: 10px;
        max-width: none;
        transform: translateY(-100%);

        &--visible {
          transform: translateY(0);
        }
      }
    }
  `]
})
export class NotificationComponent {
  @Input() message = '';
  @Input() type: NotificationType = 'info';
  @Input() show = false;
  @Input() dismissible = true;

  dismiss(): void {
    this.show = false;
  }
} 
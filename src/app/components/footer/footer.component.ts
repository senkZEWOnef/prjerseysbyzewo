import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  newsletterEmail = '';

  subscribeNewsletter() {
    if (this.newsletterEmail) {
      // TODO: Implement newsletter subscription
      console.log('Newsletter subscription:', this.newsletterEmail);
      
      // Show success message (you could use a toast service here)
      alert('¡Gracias por suscribirte! Te mantendremos al día con las últimas novedades.');
      
      // Reset form
      this.newsletterEmail = '';
    }
  }
}
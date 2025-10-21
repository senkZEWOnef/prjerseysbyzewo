import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  subscribe: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  submitting = false;
  messageSubmitted = false;

  contactForm: ContactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    subscribe: false
  };

  async submitContactForm(): Promise<void> {
    if (!this.isFormValid()) {
      return;
    }

    this.submitting = true;

    try {
      // Simulate form submission
      await this.simulateFormSubmission();
      
      // Show success message
      this.messageSubmitted = true;
      
      // Reset form
      this.resetForm();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        this.messageSubmitted = false;
      }, 5000);

    } catch (error) {
      console.error('Error submitting form:', error);
      // TODO: Show error message to user
    } finally {
      this.submitting = false;
    }
  }

  private isFormValid(): boolean {
    return !!(
      this.contactForm.name.trim() &&
      this.contactForm.email.trim() &&
      this.contactForm.subject &&
      this.contactForm.message.trim()
    );
  }

  private async simulateFormSubmission(): Promise<void> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Contact form submitted:', this.contactForm);
        resolve();
      }, 2000);
    });
  }

  private resetForm(): void {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      subscribe: false
    };
  }
}
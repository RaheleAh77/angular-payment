import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PaymentDetail } from 'src/app/services/payment.model';
import { PaymentService } from 'src/app/services/payment.service';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css'],
})
export class PaymentFormComponent {
  constructor(private paymentService:PaymentService){}
  onSubmit(formData: NgForm) {
    const paymentInfo: PaymentDetail = formData.value;
    this.paymentService.postPaymentDetail(paymentInfo);
    formData.reset();
  }
}

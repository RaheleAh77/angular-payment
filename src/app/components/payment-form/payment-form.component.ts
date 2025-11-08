import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';
import { PaymentDetail } from 'src/app/services/payment.model';
import { PaymentService } from 'src/app/services/payment.service';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css'],
})
export class PaymentFormComponent implements OnInit, OnDestroy {
  paymentSubscription: Subscription;
  paymentDetailForm:PaymentDetail={
    paymentDetailId: 0,
    cardOwnerName: '',
    cardNumber: '',
    expirationDate: '',
    securityCode: ''
  };
  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.paymentSubscription = this.paymentService.currentPaymentDetail.subscribe(paymentDetail => {
      this.paymentDetailForm = paymentDetail;
    });
  }

  ngOnDestroy(): void {
      this.paymentSubscription.unsubscribe();
  }
  onSubmit(formData: NgForm) {
    const paymentInfo: PaymentDetail = formData.value;
    if (paymentInfo.paymentDetailId == 0 || paymentInfo.paymentDetailId == null) {
      delete paymentInfo.paymentDetailId;
      this.paymentService.postPaymentDetail(paymentInfo);
    } else {
      this.paymentService.putPaymentDetail(paymentInfo);
    }
    formData.reset();
  }
}

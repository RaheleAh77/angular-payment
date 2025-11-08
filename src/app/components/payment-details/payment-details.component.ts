import { Component, OnInit } from '@angular/core';
import { PaymentDetail } from 'src/app/services/payment.model';
import { PaymentService } from 'src/app/services/payment.service';

@Component({
  selector: 'app-payment-details',
  templateUrl: './payment-details.component.html',
  styleUrls: ['./payment-details.component.css']
})
export class PaymentDetailsComponent implements OnInit {
  paymentDetails: PaymentDetail[];

  constructor(private paymentService: PaymentService) {}
  ngOnInit(): void {
    this.paymentService.paymentListChanged.subscribe((paymentList) => {
      this.paymentDetails = paymentList;
    });
    this.paymentService.getPaymentDetail();
  }

  updateCurrentPayment(paymentDetail: PaymentDetail) {
    this.paymentService.currentPaymentDetail.next({...paymentDetail});
  }

  onDelete(event:Event,paymentId:number){
    event.stopPropagation();
    this.paymentService.deletePaymentDetail(paymentId);
  }
}

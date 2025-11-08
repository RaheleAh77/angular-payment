import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PaymentDetail } from './payment.model';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private httpClient: HttpClient) {}

  readonly baseUrl = 'http://localhost:5293/api/PaymentDetails';
  paymentListChanged = new BehaviorSubject<PaymentDetail[]>([]);
  currentPaymentDetail = new Subject<PaymentDetail>();

  postPaymentDetail(paymentData: PaymentDetail) {
    return this.httpClient
      .post(this.baseUrl, paymentData)
      .subscribe((newPaymentRes) => {
        const currentPaymentArray = this.paymentListChanged.getValue() || [];
        this.paymentListChanged.next([
          ...currentPaymentArray,
          newPaymentRes as PaymentDetail,
        ]);
      });
  }

  getPaymentDetail() {
    this.httpClient.get<PaymentDetail[]>(this.baseUrl).subscribe((paymentRes)=> {
      this.paymentListChanged.next([...paymentRes]);
    })
  }

  putPaymentDetail(paymentData: PaymentDetail) {
    const paymentId = paymentData.paymentDetailId;
    return this.httpClient
    .put(this.baseUrl + '/' + paymentId, paymentData)
    .subscribe({
      next: (res) => {

      },
      complete: () => {
        this.getPaymentDetail();
      },
    });
  }
}

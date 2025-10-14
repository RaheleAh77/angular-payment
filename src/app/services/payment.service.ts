import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PaymentDetail } from './payment.model';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private httpClient: HttpClient) {}

  readonly baseUrl = 'http://localhost:5293/api/PaymentDetails';

  postPaymentDetail(paymentData: PaymentDetail) {
    return this.httpClient.post(this.baseUrl, paymentData);
  }
}

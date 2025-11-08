import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PaymentDetail } from './payment.model';
import { BehaviorSubject, Subject } from 'rxjs';
import { UiService } from './ui.service';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private httpClient: HttpClient, private uiService: UiService) {}

  readonly baseUrl = 'http://localhost:5293/api/PaymentDetails';
  paymentListChanged = new BehaviorSubject<PaymentDetail[]>([]);
  currentPaymentDetail = new Subject<PaymentDetail>();

  postPaymentDetail(paymentData: PaymentDetail) {
    return this.httpClient.post(this.baseUrl, paymentData).subscribe({
      next: (newPaymentRes) => {
        const currentPaymentArray = this.paymentListChanged.getValue() || [];
        this.paymentListChanged.next([
          ...currentPaymentArray,
          newPaymentRes as PaymentDetail,
        ]);
      },
      complete: () => {
        this.uiService.showSuccess('موفقیت', 'اطلاعات با موفقیت ثبت شد');
      },
      error: () => {
        this.uiService.showSuccess('خطا', 'ثبت با خطا مواجه شد');
      },
    });
  }

  getPaymentDetail() {
    this.httpClient.get<PaymentDetail[]>(this.baseUrl).subscribe({
      next: (paymentRes) => {
        this.paymentListChanged.next([...paymentRes]);
      },
      error: () => {
        this.uiService.showSuccess('خطا', 'دریافت با خطا مواجه شد');
      },
    });
  }

  putPaymentDetail(paymentData: PaymentDetail) {
    const paymentId = paymentData.paymentDetailId;
    return this.httpClient
      .put(this.baseUrl + '/' + paymentId, paymentData)
      .subscribe({
        next: (res) => {},
        complete: () => {
          this.getPaymentDetail();
          this.uiService.showSuccess('موفقیت', 'اطلاعات با موفقیت بروز شد');
        },
        error: (error) => {
          this.uiService.showSuccess('خطا', 'بروزرسانی با خطا مواجه شد');
        },
      });
  }

  deletePaymentDetail(paymentId: number) {
    this.httpClient.delete(this.baseUrl + '/' + paymentId).subscribe({
      complete: () => {
        this.getPaymentDetail();
        this.uiService.showSuccess('موفقیت', 'اطلاعات با موفقیت حذف شد');
      },
      error: (error) => {
        this.uiService.showSuccess('خطا', 'حذف با خطا مواجه شد');
      },
    });
  }
}

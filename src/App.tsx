import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  calculateShippingAndPayment,
  CalculationResult,
  formatWon,
} from './utils/shippingCalculator';

const CREATOR_NAME = '홍길동';

export default function App() {
  const [regularPrice, setRegularPrice] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<string>('');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<string>('');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const calculated = calculateShippingAndPayment(
      regularPrice,
      discountAmount,
      freeShippingThreshold,
    );
    setResult(calculated);
  };

  const handleReset = () => {
    setRegularPrice('');
    setDiscountAmount('');
    setFreeShippingThreshold('');
    setResult(null);
  };

  const progressRatio =
    result && result.ok && result.freeShippingThreshold > 0
      ? Math.min(100, Math.max(0, (result.paymentAmount / result.freeShippingThreshold) * 100))
      : result && result.ok && result.freeShippingThreshold === 0
        ? 100
        : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 맨위 제목 줄: 앱 제목+유형(왼쪽) 및 제작자 표기(같은 줄 오른쪽 끝) */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <h1 className="text-base sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
            무료배송, 결제 금액 계산기 (B형)
          </h1>
          <span className="text-sm sm:text-base font-semibold text-slate-700 whitespace-nowrap shrink-0">
            제작자: {CREATOR_NAME}
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* 입력 영역 */}
          <section
            aria-label="금액 입력"
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="pb-5 mb-6 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">주문 금액 입력</h2>
                <p className="mt-1 text-sm text-slate-500">
                  상품 정가, 할인 금액, 무료배송 기준을 모두 입력한 뒤 계산하기를 눌러주세요.
                </p>
              </div>

              <form id="shipping-calc-form" onSubmit={handleCalculate} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="regular-price"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    상품 정가
                  </label>
                  <div className="relative">
                    <input
                      id="regular-price"
                      name="regularPrice"
                      type="number"
                      step="any"
                      inputMode="decimal"
                      value={regularPrice}
                      onChange={(e) => setRegularPrice(e.target.value)}
                      placeholder="예: 35000"
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-4 pr-10 py-2.5 text-base font-numeric text-right text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:border-slate-900 transition-colors duration-150"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-medium text-slate-500">
                      원
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="discount-amount"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    할인 금액
                  </label>
                  <div className="relative">
                    <input
                      id="discount-amount"
                      name="discountAmount"
                      type="number"
                      step="any"
                      inputMode="decimal"
                      value={discountAmount}
                      onChange={(e) => setDiscountAmount(e.target.value)}
                      placeholder="예: 5000"
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-4 pr-10 py-2.5 text-base font-numeric text-right text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:border-slate-900 transition-colors duration-150"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-medium text-slate-500">
                      원
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="free-shipping-threshold"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    무료배송 기준
                  </label>
                  <div className="relative">
                    <input
                      id="free-shipping-threshold"
                      name="freeShippingThreshold"
                      type="number"
                      step="any"
                      inputMode="decimal"
                      value={freeShippingThreshold}
                      onChange={(e) => setFreeShippingThreshold(e.target.value)}
                      placeholder="예: 30000"
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-4 pr-10 py-2.5 text-base font-numeric text-right text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:border-slate-900 transition-colors duration-150"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-medium text-slate-500">
                      원
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] px-6 py-2.5 rounded-lg bg-slate-900 text-white text-sm sm:text-base font-semibold hover:bg-slate-800 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    계산하기
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="입력 초기화"
                    className="min-h-[46px] px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    초기화
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* 결과 영역 */}
          <section
            aria-label="계산 결과"
            aria-live="polite"
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="pb-5 mb-6 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">계산 결과 및 판정</h2>
                <p className="mt-1 text-sm text-slate-500">
                  최종 결제 금액과 무료배송 달성 여부를 확인합니다.
                </p>
              </div>

              {result === null && (
                <div className="py-10 text-center space-y-3">
                  <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center">
                    <Truck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-base font-medium text-slate-700">
                    계산 결과가 여기에 표시됩니다
                  </p>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto">
                    왼쪽 입력칸에 금액을 입력하고 <span className="font-semibold text-slate-700">계산하기</span> 버튼을 눌러주세요.
                  </p>
                </div>
              )}

              {result !== null && !result.ok && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50/70 p-6 flex items-start gap-3.5"
                >
                  <AlertCircle
                    className="w-5 h-5 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-base font-semibold text-rose-800">{result.message}</p>
                    <p className="mt-1 text-sm text-rose-700">
                      빈칸이나 음수가 입력되었거나 할인 금액이 상품 정가보다 큽니다.
                    </p>
                  </div>
                </div>
              )}

              {result !== null && result.ok && (
                <div className="space-y-6">
                  {/* 결제 금액 + 판정 요약 */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100">
                    <div>
                      <span className="block text-sm font-medium text-slate-500">결제 금액</span>
                      <span
                        data-testid="payment-amount"
                        className="mt-1 block text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-numeric"
                      >
                        {formatWon(result.paymentAmount)}
                      </span>
                    </div>

                    <div className="sm:text-right">
                      <span className="block text-sm font-medium text-slate-500 mb-1">판정</span>
                      {result.status === 'free' && (
                        <div
                          data-testid="judgment-label"
                          className="inline-flex items-center gap-2 text-lg font-bold text-emerald-700"
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{result.judgment}</span>
                        </div>
                      )}
                      {result.status === 'almost' && (
                        <div
                          data-testid="judgment-label"
                          className="inline-flex items-center gap-2 text-lg font-bold text-amber-700"
                        >
                          <ShoppingBag className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{result.judgment}</span>
                        </div>
                      )}
                      {result.status === 'paid' && (
                        <div
                          data-testid="judgment-label"
                          className="inline-flex items-center gap-2 text-lg font-bold text-rose-700"
                        >
                          <Package className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{result.judgment}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 무료배송이 아닐 때만 부족분 안내 출력 */}
                  {result.status !== 'free' && result.shortfallMessage && (
                    <div
                      data-testid="shortfall-notice"
                      className={
                        result.status === 'almost'
                          ? 'rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3.5 text-sm font-semibold text-amber-900 flex items-center gap-2.5'
                          : 'rounded-lg border border-rose-200 bg-rose-50/70 px-4 py-3.5 text-sm font-semibold text-rose-900 flex items-center gap-2.5'
                      }
                    >
                      <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{result.shortfallMessage}</span>
                    </div>
                  )}

                  {/* 무료배송 기준 진행 바 */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>무료배송 기준 달성률</span>
                      <span className="font-numeric font-medium text-slate-700">
                        {formatWon(result.paymentAmount)} / {formatWon(result.freeShippingThreshold)}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-200 ${
                          result.status === 'free'
                            ? 'bg-emerald-600'
                            : result.status === 'almost'
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                        }`}
                        style={{ width: `${progressRatio}%` }}
                      />
                    </div>
                  </div>

                  {/* 계산 내역 표 */}
                  <dl className="pt-2 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500">상품 정가</dt>
                      <dd className="font-numeric font-medium text-slate-900">
                        {formatWon(result.regularPrice)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500">할인 금액</dt>
                      <dd className="font-numeric font-medium text-slate-900">
                        - {formatWon(result.discountAmount)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                      <dt className="font-medium text-slate-700">무료배송 기준</dt>
                      <dd className="font-numeric font-semibold text-slate-900">
                        {formatWon(result.freeShippingThreshold)}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>

            {/* 판정 기준 안내 */}
            <div className="mt-8 pt-5 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
              <p className="font-semibold text-slate-700">판정 기준 안내</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="text-slate-600">
                  <span className="font-medium text-emerald-700">무료배송</span>
                  <span className="mx-1">·</span>
                  <span>기준 이상</span>
                </div>
                <div className="text-slate-600">
                  <span className="font-medium text-amber-700">추가 구매 안내</span>
                  <span className="mx-1">·</span>
                  <span>기준 -5,000원 이상</span>
                </div>
                <div className="text-slate-600">
                  <span className="font-medium text-rose-700">배송비 부과</span>
                  <span className="mx-1">·</span>
                  <span>그 미만</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

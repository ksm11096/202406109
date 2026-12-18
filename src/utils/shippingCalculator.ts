export type ShippingJudgment = '무료배송' | '추가 구매 안내' | '배송비 부과';

export type ShippingStatus = 'free' | 'almost' | 'paid';

export interface CalculationSuccess {
  ok: true;
  regularPrice: number;
  discountAmount: number;
  freeShippingThreshold: number;
  paymentAmount: number;
  status: ShippingStatus;
  judgment: ShippingJudgment;
  shortfallAmount: number | null;
  shortfallMessage: string | null;
}

export interface CalculationError {
  ok: false;
  message: '값을 확인해주세요';
}

export type CalculationResult = CalculationSuccess | CalculationError;

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatWon(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

export function calculateShippingAndPayment(
  regularPriceRaw: string,
  discountAmountRaw: string,
  freeShippingThresholdRaw: string,
): CalculationResult {
  const priceStr = regularPriceRaw.trim();
  const discountStr = discountAmountRaw.trim();
  const thresholdStr = freeShippingThresholdRaw.trim();

  if (priceStr === '' || discountStr === '' || thresholdStr === '') {
    return { ok: false, message: '값을 확인해주세요' };
  }

  const regularPrice = Number(priceStr);
  const discountAmount = Number(discountStr);
  const freeShippingThreshold = Number(thresholdStr);

  if (
    !Number.isFinite(regularPrice) ||
    !Number.isFinite(discountAmount) ||
    !Number.isFinite(freeShippingThreshold)
  ) {
    return { ok: false, message: '값을 확인해주세요' };
  }

  if (regularPrice < 0 || discountAmount < 0 || freeShippingThreshold < 0) {
    return { ok: false, message: '값을 확인해주세요' };
  }

  if (discountAmount > regularPrice) {
    return { ok: false, message: '값을 확인해주세요' };
  }

  const paymentAmount = roundCurrency(regularPrice - discountAmount);

  if (paymentAmount >= freeShippingThreshold) {
    return {
      ok: true,
      regularPrice,
      discountAmount,
      freeShippingThreshold,
      paymentAmount,
      status: 'free',
      judgment: '무료배송',
      shortfallAmount: null,
      shortfallMessage: null,
    };
  }

  const shortfallAmount = roundCurrency(freeShippingThreshold - paymentAmount);
  const shortfallMessage = `${formatWon(shortfallAmount)} 더 구매하면 무료배송`;

  if (paymentAmount >= freeShippingThreshold - 5000) {
    return {
      ok: true,
      regularPrice,
      discountAmount,
      freeShippingThreshold,
      paymentAmount,
      status: 'almost',
      judgment: '추가 구매 안내',
      shortfallAmount,
      shortfallMessage,
    };
  }

  return {
    ok: true,
    regularPrice,
    discountAmount,
    freeShippingThreshold,
    paymentAmount,
    status: 'paid',
    judgment: '배송비 부과',
    shortfallAmount,
    shortfallMessage,
  };
}

export type FlashToastType = 'success' | 'error' | 'info' | 'warning';

export type FlashToast = {
    type: FlashToastType;
    message: string;
};
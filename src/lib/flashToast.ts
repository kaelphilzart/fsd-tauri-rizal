import { toast } from 'vue-sonner';
import type { FlashToast } from '@/types/flashToast';

export function showToast(data?: FlashToast): void {
    if (!data) {
        return;
    }

    toast[data.type](data.message);
}
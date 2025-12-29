import { GoogleGenerativeAI } from '@google/generative-ai';
import { InventoryItem, ProcurementRequest } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'YOUR_API_KEY_HERE';
const ai = new GoogleGenerativeAI(API_KEY);

// Simple cache to avoid re-fetching same data multiple times
const insightCache = new Map<string, string>();

/**
 * Helper function to implement exponential backoff for API calls
 */
async function fetchWithRetry<T>(fn: () => Promise<T>, maxRetries = 2, initialDelay = 2000): Promise<T> {
  let lastError: any;
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;

      // Extract status code from various possible error structures
      let status = error?.status;
      if (!status && error?.error?.code) status = error.error.code;
      if (!status && typeof error?.message === 'string' && error.message.includes('429')) status = 429;

      // Only retry on 429 (Rate Limit) or 5xx (Server Error)
      if (i < maxRetries && (status === 429 || (status >= 500 && status < 600))) {
        const delay = initialDelay * Math.pow(2, i);
        console.warn(`Gemini API busy (Status: ${status}). Retrying in ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      break;
    }
  }
  throw lastError;
}

/**
 * Generates a simple hash for cache key
 */
const getCacheKey = (inventory: InventoryItem[], requests: ProcurementRequest[]) => {
  return JSON.stringify({
    inv: inventory.map(i => ({ id: i.id, stock: i.currentStock })),
    req: requests.map(r => ({ id: r.id, status: r.status }))
  });
};

export const getInventoryInsights = async (inventory: InventoryItem[], requests: ProcurementRequest[]) => {
  const cacheKey = getCacheKey(inventory, requests);
  if (insightCache.has(cacheKey)) {
    return insightCache.get(cacheKey)!;
  }

  try {
    const prompt = `
      Bạn là quản lý kho 20 năm kinh nghiệm. Dựa trên dữ liệu kho:
      Inventory: ${JSON.stringify(inventory)}
      Active Requests: ${JSON.stringify(requests)}
      
      Hãy phân tích và đưa ra 3 lời khuyên ngắn gọn (dưới 50 từ mỗi ý) cho Anh Quang (Ban Điều Hành) về tình hình vật tư, đặc biệt lưu ý về rủi ro an toàn hóa chất và tối ưu chi phí. 
      Trả về kết quả dạng text có bullets.
    `;

    const response = await fetchWithRetry(async () => {
      const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
      return await model.generateContent(prompt);
    });

    const result = response.response.text() || 'Không thể tải phân tích thông minh.';
    insightCache.set(cacheKey, result);
    return result;
  } catch (error: any) {
    console.error('Gemini Error Detail:', error);

    // Check for specific error status from all possible error paths
    let status = error?.status;
    if (!status && error?.error?.code) status = error.error.code;
    const errorMessage = error?.message || '';

    if (status === 429 || errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
      return "⚠️ Hệ thống phân tích AI đang tạm thời hết hạn mức (Quota Exceeded). \n\nLời khuyên từ kinh nghiệm 20 năm: \n• Ưu tiên kiểm tra các thiết bị bơm hóa chất ngay lập tức. \n• Rà soát lại định mức găng tay bảo hộ cho đội xe. \n• Tạm dừng các đề xuất mua sắm chưa thực sự khẩn cấp cho đến khi đối soát tồn kho hoàn tất.";
    }

    return 'Đang chờ kết nối dữ liệu thông minh hoặc dịch vụ AI đang bận. Vui lòng thử lại sau.';
  }
};

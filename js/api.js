// ==================== API Client ====================
// استبدل YOUR_SCRIPT_ID بمعرف النشر الخاص بتطبيق Google Apps Script
const API_BASE_URL = 'https://script.google.com/macros/s/AKfycbwhHPyO0NpJuroqxpuHIUysge_gGMh3gV0li4xYO12gVhKsvZuFM29cQXHLghhZHAo/exec';

//   ====  Develped by: abdekareem mafouz ====
 // ====  01090075321 =====
  // === abdelkareemmahfouz@gmail.com  ====
     


class APIClient {
    static async request(action, params = {}) {
        const sessionId = localStorage.getItem('sessionId');
        const formData = new FormData();
        formData.append('action', action);
        if (sessionId) formData.append('sessionId', sessionId);
        Object.keys(params).forEach(key => formData.append(key, params[key]));
        
        try {
            const response = await fetch(API_BASE_URL, { method: 'POST', body: formData });
            const text = await response.text();
            try {
                return JSON.parse(text);
            } catch (e) {
                console.error('Invalid JSON:', text);
                throw new Error('استجابة غير صالحة من الخادم');
            }
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // المصادقة
    static async login(email, password) {
        return this.request('login', { email, password });
    }
    static async register(userData) {
        return this.request('register', userData);
    }

    // المخزون
    static async getInventory() {
        return this.request('getInventory');
    }
    static async addInventoryItem(item) {
        return this.request('addInventoryItem', item);
    }
    static async updateInventoryItem(item) {
        return this.request('updateInventoryItem', item);
    }

    // المبيعات
    static async getSales() {
        return this.request('getSales');
    }
    static async addSale(sale) {
        return this.request('addSale', sale);
    }

    // التشخيص
    static async getDiagnoses() {
        return this.request('getDiagnoses');
    }
    static async generateDiagnosis(data) {
        return this.request('generateDiagnosis', data);
    }

    // لوحة التحكم
    static async getDashboardData() {
        return this.request('getDashboardData');
    }

    // تنبيهات واتساب
    static async sendWhatsAppAlert(message, phoneNumber) {
        return this.request('sendWhatsAppAlert', { message, phoneNumber });
    }

    // دوال المسؤول
    static async getPendingUsers() {
        return this.request('getPendingUsers');
    }
    static async updateUserStatus(data) {
        return this.request('updateUserStatus', data);
    }
}

const API = APIClient;
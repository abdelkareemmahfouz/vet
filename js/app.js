// ==================== دوال مساعدة عامة ====================


//   ====  Develped by: abdekareem mafouz ====
 // ====  01090075321 =====
// === abdelkareemmahfouz@gmail.com  ====

// عرض تحميل عام
let globalLoading = false;
function showGlobalLoading() {
    if (globalLoading) return;
    globalLoading = true;
    
    const overlay = document.createElement('div');
    overlay.id = 'globalLoading';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    overlay.innerHTML = '<div class="loading" style="width: 50px; height: 50px;"></div>';
    document.body.appendChild(overlay);
}

function hideGlobalLoading() {
    globalLoading = false;
    const overlay = document.getElementById('globalLoading');
    if (overlay) overlay.remove();
}

// عرض رسائل التنبيه
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 10000;
        min-width: 300px;
    `;
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'danger' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.opacity = '0';
        setTimeout(() => alertDiv.remove(), 300);
    }, 4000);
}

// تنسيق التاريخ
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG');
}

// التحقق من الصلاحيات
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    const sessionId = localStorage.getItem('sessionId');
    
    if (!user || !sessionId) {
        window.location.href = 'index.html';
        return null;
    }
    
    return user;
}

// التحقق من صلاحيات الطبيب
function requireVet() {
    const user = checkAuth();
    if (user && user.role !== 'vet') {
        showAlert('هذه الميزة متاحة للطبيب البيطري فقط', 'warning');
        return null;
    }
    return user;
}
export const LANGUAGES = [
    { code: 'ja', label: '日本語', icon: '🇯🇵' },
    { code: 'en', label: 'English', icon: '🇺🇸' },
    { code: 'vi', label: 'Tiếng Việt', icon: '🇻🇳' },
];

export const RECIPIENTS = {
    manager: {
        id: 'manager',
        label: { ja: '上司/店長', en: 'Manager', vi: 'Cấp trên/Quản lý' },
        politeness: 'very_polite', // Default recommended
    },
    coworker: {
        id: 'coworker',
        label: { ja: '同僚', en: 'Coworker', vi: 'Đồng nghiệp' },
        politeness: 'polite',
    },
    client: {
        id: 'client',
        label: { ja: 'お客様/取引先', en: 'Client', vi: 'Khách hàng' },
        politeness: 'very_polite',
    },
    teacher: {
        id: 'teacher',
        label: { ja: '先生', en: 'Teacher', vi: 'Giáo viên' },
        politeness: 'very_polite',
    }
};

export const POLITENESS_LEVELS = {
    casual: { id: 'casual', label: { ja: 'カジュアル', en: 'Casual', vi: 'Thân mật' } },
    polite: { id: 'polite', label: { ja: '丁寧 (基本)', en: 'Polite (Standard)', vi: 'Lịch sự' } },
    very_polite: { id: 'very_polite', label: { ja: 'かなり丁寧', en: 'Very Polite', vi: 'Trang trọng' } },
};

export const SCENARIOS = [
    {
        id: 'late_train',
        icon: '🚃',
        category: 'late',
        label: { ja: '電車遅延で遅刻', en: 'Late (Train Delay)', vi: 'Đến muộn (Tàu trễ)' },
        fields: ['time', 'current_location', 'reason_detail'], // Custom fields needed
        defaults: { reason: '電車遅延', action: 'late' }
    },
    {
        id: 'late_sick',
        icon: '😷',
        category: 'late',
        label: { ja: '体調不良で遅刻', en: 'Late (Sick)', vi: 'Đến muộn (Ốm)' },
        fields: ['time', 'symptoms'],
        defaults: { reason: '体調不良', action: 'late' }
    },
    {
        id: 'absence_sick',
        icon: '🤒',
        category: 'absence',
        label: { ja: '病欠 (当日)', en: 'Absence (Sick)', vi: 'Nghỉ ốm' },
        fields: ['date', 'symptoms', 'hospital_visit'],
        defaults: { reason: '体調不良', action: 'absent' }
    },
    {
        id: 'absence_planned',
        icon: '📅',
        category: 'absence',
        label: { ja: '有給/休暇申請', en: 'Leave Request', vi: 'Xin nghỉ phép' },
        fields: ['date', 'reason'],
        defaults: { action: 'absent' }
    },
    {
        id: 'early_leave',
        icon: '🏃',
        category: 'other',
        label: { ja: '早退連絡', en: 'Leaving Early', vi: 'Về sớm' },
        fields: ['time', 'reason'],
        defaults: { action: 'early' }
    },
    {
        id: 'report_progress',
        icon: '📊',
        category: 'work',
        label: { ja: '進捗報告', en: 'Progress Report', vi: 'Báo cáo tiến độ' },
        fields: ['task_name', 'status', 'issues'],
        defaults: { action: 'report' }
    },
    {
        id: 'question',
        icon: '❓',
        category: 'work',
        label: { ja: '質問・確認', en: 'Question', vi: 'Hỏi/Xác nhận' },
        fields: ['topic', 'question_detail'],
        defaults: { action: 'question' }
    },
    {
        id: 'thank_you',
        icon: '🙏',
        category: 'social',
        label: { ja: 'お礼', en: 'Thank You', vi: 'Cảm ơn' },
        fields: ['target', 'reason'],
        defaults: { action: 'thanks' }
    },
    {
        id: 'apology',
        icon: '🙇',
        category: 'social',
        label: { ja: '謝罪', en: 'Apology', vi: 'Xin lỗi' },
        fields: ['reason', 'measure'],
        defaults: { action: 'apology' }
    },
    {
        id: 'consultation',
        icon: '🗣',
        category: 'work',
        label: { ja: '社内相談', en: 'Consultation (Internal)', vi: 'Trao đổi (Nội bộ)' },
        fields: ['topic', 'time_options'],
        defaults: { action: 'consult' }
    },
    // External Business Scenarios
    {
        id: 'external_inquiry',
        icon: '✉️',
        category: 'business_external',
        label: { ja: '「社外」お問い合わせ', en: 'Inquiry (External)', vi: 'Liên hệ khách hàng (Câu hỏi)' },
        fields: ['company_name', 'topic', 'question_detail'],
        defaults: { action: 'inquiry', company_name: '' }
    },
    {
        id: 'external_report',
        icon: '📈',
        category: 'business_external',
        label: { ja: '「社外」進捗報告', en: 'Report (External)', vi: 'Báo cáo khách hàng' },
        fields: ['company_name', 'topic', 'status', 'next_step'],
        defaults: { action: 'report_ext', company_name: '' }
    },
    {
        id: 'external_consult',
        icon: '🤝',
        category: 'business_external',
        label: { ja: '「社外」ご相談・依頼', en: 'Consultation (External)', vi: 'Thảo luận/Nhờ vả khách hàng' },
        fields: ['company_name', 'topic', 'request_detail'],
        defaults: { action: 'consult_ext', company_name: '' }
    },
    // Pro Email Reply Scenarios
    {
        id: 'reply_schedule',
        icon: '🗓️',
        category: 'pro_reply',
        label: { ja: '日程調整への返信', en: 'Reply: Schedule Adjustment', vi: 'Trả lời: Chốt lịch hẹn' },
        fields: ['company_name', 'topic', 'date_confirm', 'date_alt'], // date_confirm = accept, date_alt = propose other
        defaults: { action: 'reply_schedule', company_name: '' }
    },
    {
        id: 'reply_decline',
        icon: '🙅',
        category: 'pro_reply',
        label: { ja: '丁寧なお断り', en: 'Reply: Polite Decline', vi: 'Trả lời: Từ chối khéo' },
        fields: ['company_name', 'topic', 'reason'],
        defaults: { action: 'reply_decline', company_name: '' }
    },
    {
        id: 'reply_basic',
        icon: '✅',
        category: 'pro_reply',
        label: { ja: '承諾・了解', en: 'Reply: Accept/Acknowledge', vi: 'Trả lời: Đồng ý/Đã hiểu' },
        fields: ['company_name', 'topic', 'message_body'],
        defaults: { action: 'reply_basic', company_name: '' }
    },
    {
        id: 'reply_thankyou',
        icon: '💐',
        category: 'pro_reply',
        label: { ja: 'お礼への返信', en: 'Reply: You\'re welcome', vi: 'Trả lời: Khi được cảm ơn' },
        fields: ['company_name', 'topic'],
        defaults: { action: 'reply_thanks', company_name: '' }
    }
];

import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'mm' | 'th';

const T: Record<Lang, Record<string, string>> = {
  en: {
    // App
    appName: 'ParagonX',
    tagline: 'Exclusive Content Platform',

    // Nav
    home: 'Home', gallery: 'Gallery', stories: 'Stories',
    saved: 'Saved', profile: 'Profile',

    // Home
    popular: 'Popular', artGallery: 'Art Gallery',
    inspiration: 'Inspiration', premium: 'Premium',
    topRated: 'Top Rated', comics: 'Comics',
    narratives: 'Narratives', liveStreams: 'Live Streams',
    models: 'Models', creators: 'Creators',
    categories: 'Categories', series: 'Series',
    springSale: 'SPRING SALE', getOff: 'Get 65% OFF',
    limitedTime: 'Limited Time',
    turnOnNotif: 'Turn on notifications',
    notifDesc: 'Don\'t miss new releases, interactive stories and more',

    // Gallery
    allContent: 'All', newContent: 'New', freeContent: 'Free',
    viewAll: 'View all', photos: 'photos',
    today: 'Today', dayAgo: 'day ago', daysAgo: 'days ago',

    // Auth
    signIn: 'Sign In', signUp: 'Sign Up', logout: 'Sign Out',
    email: 'Email', password: 'Password', username: 'Username',
    displayName: 'Display Name', forgotPassword: 'Forgot Password?',
    noAccount: 'No account?', haveAccount: 'Have an account?',
    createAccount: 'Create Account', welcomeBack: 'Welcome back',
    loginFail: 'Invalid email or password',

    // Profile
    profileTitle: 'Profile', liked: 'Liked', wipes: 'Wipes',
    accountSettings: 'Account Settings', notifications: 'Notifications',
    privacy: 'Privacy & Security', helpSupport: 'Help & Support',
    terms: 'Terms & Privacy Policy', language: 'Language',
    premiumMember: 'Premium Member', upgradePremium: 'Upgrade to Premium',
    unlockPremium: 'Unlock Premium',
    unlimitedWipes: 'Unlimited wipes · Full gallery · All videos',

    // Creator
    creatorDashboard: 'Creator Dashboard',
    uploadContent: 'Upload Content', goLive: 'Go Live',
    myContent: 'My Content', statistics: 'Statistics',
    followers: 'Followers', revenue: 'Revenue',
    totalViews: 'Total Views', totalLikes: 'Total Likes',
    earnings: 'Earnings', thisMonth: 'This Month',
    uploadPhoto: 'Upload Photo', addTitle: 'Add Title',
    addDescription: 'Add Description', publish: 'Publish',
    draft: 'Draft', liveNow: 'Live Now',
    startStream: 'Start Streaming', endStream: 'End Stream',
    streamTitle: 'Stream Title', viewers: 'Viewers',

    // Settings
    bio: 'Bio', socialLinks: 'Social Links',
    saveChanges: 'Save Changes', updatePassword: 'Update Password',
    currentPassword: 'Current Password', newPassword: 'New Password',
    deleteAccount: 'Delete Account', ageRestriction: '18+ Content',
    privacyPolicy: 'Privacy Policy', termsService: 'Terms of Service',

    // Premium
    unlimited: 'Unlimited', perMonth: '/month',
    bestValue: 'Best Value', subscribe: 'Subscribe Now',
    premiumFeatures: 'Premium Features',

    // Misc
    loading: 'Loading...', error: 'Something went wrong',
    noContent: 'No content yet', seeAll: 'See All',
    back: 'Back', close: 'Close', share: 'Share',
    save: 'Save', report: 'Report', download: 'Download',
    cancel: 'Cancel', confirm: 'Confirm',
    views: 'views', likes: 'Likes',
    free: 'FREE', newBadge: 'NEW',
    swipeToReveal: 'Swipe to reveal',
    brushActive: 'Brush active · Swipe blurred photos',
    premiumOnly: 'Premium Only',
    tapBrushReveal: 'Tap the brush below to reveal',
    dailyLimitReached: 'Daily limit reached',
    upgradeUnlimited: 'Upgrade to Unlimited',
    goPremium: 'Go Premium',
    creator: 'Creator', backstage: 'Backstage',
    collections: 'Collections', readMore: 'Read More',
  },

  mm: {
    appName: 'ParagonX',
    tagline: 'သီးသန့် အကြောင်းအရာ ပလက်ဖောင်း',

    home: 'ပင်မ', gallery: 'ဓာတ်ပုံများ', stories: 'ဇာတ်လမ်းများ',
    saved: 'သိမ်းဆည်းထား', profile: 'ကိုယ်ရေးအချက်',

    popular: 'နာမည်ကြီး', artGallery: 'အနုပညာ ဓာတ်ပုံ',
    inspiration: 'လှုံ့ဆော်မှု', premium: 'ပရီမီယမ်',
    topRated: 'အကောင်းဆုံး', comics: 'ကာတွန်း',
    narratives: 'ဇာတ်ကြောင်း', liveStreams: 'တိုက်ရိုက်ထုတ်လွှင့်',
    models: 'မော်ဒယ်များ', creators: 'ဖန်တီးသူများ',
    categories: 'အမျိုးအစား', series: 'စီးရီး',
    springSale: 'နွေဦးလျှော့စျေး', getOff: '၆၅% လျှော့ဈေး',
    limitedTime: 'အချိန်ကန့်သတ်',
    turnOnNotif: 'အကြောင်းကြားချက် ဖွင့်ပါ',
    notifDesc: 'သတင်းအသစ်များ လက်ခံရန် ဖွင့်ပါ',

    allContent: 'အားလုံး', newContent: 'အသစ်', freeContent: 'အခမဲ့',
    viewAll: 'အားလုံးကြည့်', photos: 'ဓာတ်ပုံ',
    today: 'ယနေ့', dayAgo: 'ရက်ကြာ', daysAgo: 'ရက်ကြာ',

    signIn: 'ဝင်ရောက်ရန်', signUp: 'မှတ်ပုံတင်', logout: 'ထွက်မည်',
    email: 'အီးမေးလ်', password: 'စကားဝှက်', username: 'အသုံးပြုသူနာမည်',
    displayName: 'ပြမည့်နာမည်', forgotPassword: 'စကားဝှက် မေ့နေသလား?',
    noAccount: 'အကောင့်မရှိဘူးလား?', haveAccount: 'အကောင့်ရှိပြီးလား?',
    createAccount: 'အကောင့်ဖွင့်', welcomeBack: 'ပြန်ကြိုဆိုပါ၏',
    loginFail: 'အီးမေးလ် သို့မဟုတ် စကားဝှက် မမှန်ပါ',

    profileTitle: 'ကိုယ်ရေး', liked: 'ကြိုက်သည်', wipes: 'ဖော်ထုတ်မှု',
    accountSettings: 'အကောင့်ဆက်တင်', notifications: 'အကြောင်းကြား',
    privacy: 'ကိုယ်ရေးလုံခြုံမှု', helpSupport: 'အကူအညီ',
    terms: 'သတ်မှတ်ချက်', language: 'ဘာသာစကား',
    premiumMember: 'ပရီမီယမ် အဖွဲ့ဝင်', upgradePremium: 'ပရီမီယမ် တိုးမြင့်',
    unlockPremium: 'ပရီမီယမ် ဖွင့်ပါ',
    unlimitedWipes: 'အကန့်အသတ်မဲ့ · ဓာတ်ပုံ အားလုံး · ဗီဒီယိုများ',

    creatorDashboard: 'ဖန်တီးသူ ထိန်းချုပ်မှု',
    uploadContent: 'အကြောင်းအရာ တင်မည်', goLive: 'တိုက်ရိုက်ထုတ်မည်',
    myContent: 'ကျွန်ုပ်၏ အကြောင်းအရာ', statistics: 'စာရင်းအင်း',
    followers: 'နောက်လိုက်', revenue: 'ဝင်ငွေ',
    totalViews: 'ကြည့်ရှုမှုစုစုပေါင်း', totalLikes: 'ကြိုက်နှစ်သက်မှုစုစုပေါင်း',
    earnings: 'ဝင်ငွေ', thisMonth: 'ဤလ',
    uploadPhoto: 'ဓာတ်ပုံ တင်မည်', addTitle: 'ခေါင်းစဉ် ထည့်ပါ',
    addDescription: 'ဖော်ပြချက် ထည့်ပါ', publish: 'ထုတ်ဝေ',
    draft: 'မူကြမ်း', liveNow: 'တိုက်ရိုက်',
    startStream: 'စတင်ထုတ်လွှင့်', endStream: 'ရပ်တန့်',
    streamTitle: 'ထုတ်လွှင့်ခေါင်းစဉ်', viewers: 'ကြည့်သူ',

    bio: 'မိတ်ဆက်', socialLinks: 'လူမှုဆက်ကွန်ရက်',
    saveChanges: 'သိမ်းဆည်း', updatePassword: 'စကားဝှက် ပြောင်း',
    currentPassword: 'လက်ရှိ စကားဝှက်', newPassword: 'စကားဝှက်အသစ်',
    deleteAccount: 'အကောင့် ဖျက်သိမ်း', ageRestriction: '၁၈+ အကြောင်းအရာ',
    privacyPolicy: 'ကိုယ်ရေးမူဝါဒ', termsService: 'ဝန်ဆောင်မှုသတ်မှတ်ချက်',

    unlimited: 'အကန့်အသတ်မဲ့', perMonth: '/လ',
    bestValue: 'အကောင်းဆုံး တန်ဖိုး', subscribe: 'ယခုစာရင်းသွင်း',
    premiumFeatures: 'ပရီမီယမ် အင်္ဂါရပ်များ',

    loading: 'တင်နေသည်...', error: 'အမှားတစ်ခု ဖြစ်ပွားသည်',
    noContent: 'အကြောင်းအရာ မရှိသေး', seeAll: 'အားလုံးကြည့်',
    back: 'နောက်သို့', close: 'ပိတ်', share: 'မျှဝေ',
    save: 'သိမ်း', report: 'တိုင်ကြား', download: 'ဒေါင်းလုဒ်',
    cancel: 'မလုပ်', confirm: 'အတည်ပြု',
    views: 'ကြည့်ရှုမှု', likes: 'ကြိုက်',
    free: 'အခမဲ့', newBadge: 'အသစ်',
    swipeToReveal: 'ဖော်ထုတ်ရန် ပွတ်ဆွဲပါ',
    brushActive: 'ဘရပ်ရှ် ဖွင့်ထား · ပုံများကို ပွတ်ဆွဲပါ',
    premiumOnly: 'ပရီမီယမ် သာ',
    tapBrushReveal: 'ဘရပ်ရှ် နှိပ်၍ ဖော်ထုတ်ပါ',
    dailyLimitReached: 'နေ့စဉ် ကန့်သတ်ချက် ပြည့်သွားသည်',
    upgradeUnlimited: 'အကန့်အသတ်မဲ့ ဖွင့်ပါ',
    goPremium: 'ပရီမီယမ် သွားမည်',
    creator: 'ဖန်တီးသူ', backstage: 'နောက်ကွယ်',
    collections: 'စုစည်းမှု', readMore: 'ဆက်ဖတ်',
  },

  th: {
    appName: 'ParagonX',
    tagline: 'แพลตฟอร์มคอนเทนต์เอกสิทธิ์',

    home: 'หน้าหลัก', gallery: 'แกลเลอรี', stories: 'เรื่องราว',
    saved: 'บันทึก', profile: 'โปรไฟล์',

    popular: 'ยอดนิยม', artGallery: 'แกลเลอรีศิลปะ',
    inspiration: 'แรงบันดาลใจ', premium: 'พรีเมียม',
    topRated: 'คะแนนสูงสุด', comics: 'การ์ตูน',
    narratives: 'เรื่องเล่า', liveStreams: 'สตรีมสด',
    models: 'นางแบบ', creators: 'ครีเอเตอร์',
    categories: 'หมวดหมู่', series: 'ซีรีส์',
    springSale: 'เซลฤดูใบไม้ผลิ', getOff: 'ลด 65%',
    limitedTime: 'เวลาจำกัด',
    turnOnNotif: 'เปิดการแจ้งเตือน',
    notifDesc: 'ไม่พลาดคอนเทนต์ใหม่และอื่นๆ',

    allContent: 'ทั้งหมด', newContent: 'ใหม่', freeContent: 'ฟรี',
    viewAll: 'ดูทั้งหมด', photos: 'รูปภาพ',
    today: 'วันนี้', dayAgo: 'วันที่แล้ว', daysAgo: 'วันที่แล้ว',

    signIn: 'เข้าสู่ระบบ', signUp: 'สมัครสมาชิก', logout: 'ออกจากระบบ',
    email: 'อีเมล', password: 'รหัสผ่าน', username: 'ชื่อผู้ใช้',
    displayName: 'ชื่อที่แสดง', forgotPassword: 'ลืมรหัสผ่าน?',
    noAccount: 'ยังไม่มีบัญชี?', haveAccount: 'มีบัญชีแล้ว?',
    createAccount: 'สร้างบัญชี', welcomeBack: 'ยินดีต้อนรับกลับ',
    loginFail: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',

    profileTitle: 'โปรไฟล์', liked: 'ถูกใจ', wipes: 'การเปิดเผย',
    accountSettings: 'การตั้งค่าบัญชี', notifications: 'การแจ้งเตือน',
    privacy: 'ความเป็นส่วนตัว', helpSupport: 'ช่วยเหลือ',
    terms: 'ข้อกำหนดและนโยบาย', language: 'ภาษา',
    premiumMember: 'สมาชิกพรีเมียม', upgradePremium: 'อัปเกรดพรีเมียม',
    unlockPremium: 'ปลดล็อกพรีเมียม',
    unlimitedWipes: 'ไม่จำกัด · แกลเลอรีเต็มรูปแบบ · วิดีโอทั้งหมด',

    creatorDashboard: 'แดชบอร์ดครีเอเตอร์',
    uploadContent: 'อัปโหลดคอนเทนต์', goLive: 'ไลฟ์สด',
    myContent: 'คอนเทนต์ของฉัน', statistics: 'สถิติ',
    followers: 'ผู้ติดตาม', revenue: 'รายได้',
    totalViews: 'ยอดชมทั้งหมด', totalLikes: 'ยอดไลก์ทั้งหมด',
    earnings: 'รายได้', thisMonth: 'เดือนนี้',
    uploadPhoto: 'อัปโหลดรูป', addTitle: 'เพิ่มชื่อเรื่อง',
    addDescription: 'เพิ่มคำอธิบาย', publish: 'เผยแพร่',
    draft: 'แบบร่าง', liveNow: 'ไลฟ์อยู่',
    startStream: 'เริ่มสตรีม', endStream: 'สิ้นสุดสตรีม',
    streamTitle: 'ชื่อสตรีม', viewers: 'ผู้ชม',

    bio: 'ประวัติย่อ', socialLinks: 'โซเชียลมีเดีย',
    saveChanges: 'บันทึกการเปลี่ยนแปลง', updatePassword: 'เปลี่ยนรหัสผ่าน',
    currentPassword: 'รหัสผ่านปัจจุบัน', newPassword: 'รหัสผ่านใหม่',
    deleteAccount: 'ลบบัญชี', ageRestriction: 'เนื้อหา 18+',
    privacyPolicy: 'นโยบายความเป็นส่วนตัว', termsService: 'ข้อกำหนดการให้บริการ',

    unlimited: 'ไม่จำกัด', perMonth: '/เดือน',
    bestValue: 'คุ้มค่าที่สุด', subscribe: 'สมัครเลย',
    premiumFeatures: 'ฟีเจอร์พรีเมียม',

    loading: 'กำลังโหลด...', error: 'เกิดข้อผิดพลาด',
    noContent: 'ยังไม่มีคอนเทนต์', seeAll: 'ดูทั้งหมด',
    back: 'กลับ', close: 'ปิด', share: 'แชร์',
    save: 'บันทึก', report: 'รายงาน', download: 'ดาวน์โหลด',
    cancel: 'ยกเลิก', confirm: 'ยืนยัน',
    views: 'ยอดชม', likes: 'ถูกใจ',
    free: 'ฟรี', newBadge: 'ใหม่',
    swipeToReveal: 'ปัดเพื่อเปิดเผย',
    brushActive: 'แปรงพร้อมใช้ · ปัดบนรูปที่เบลอ',
    premiumOnly: 'พรีเมียมเท่านั้น',
    tapBrushReveal: 'แตะแปรงด้านล่างเพื่อเปิดเผย',
    dailyLimitReached: 'ถึงขีดจำกัดรายวันแล้ว',
    upgradeUnlimited: 'อัปเกรดเป็นไม่จำกัด',
    goPremium: 'ไปพรีเมียม',
    creator: 'ครีเอเตอร์', backstage: 'เบื้องหลัง',
    collections: 'คอลเลกชัน', readMore: 'อ่านเพิ่มเติม',
  }
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private _lang = signal<Lang>((localStorage.getItem('lang') as Lang) || 'en');
  lang = this._lang.asReadonly();

  t(key: string): string {
    return T[this._lang()][key] || T['en'][key] || key;
  }

  setLang(l: Lang) {
    this._lang.set(l);
    localStorage.setItem('lang', l);
  }

  get langs() {
    return [
      { code: 'en' as Lang, label: 'English', flag: '🇺🇸' },
      { code: 'mm' as Lang, label: 'မြန်မာ', flag: '🇲🇲' },
      { code: 'th' as Lang, label: 'ภาษาไทย', flag: '🇹🇭' },
    ];
  }
}


import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

const translations = {
  en: {
    'app.title': 'JDM', // Changed to simple Tenant Name
    'login.title': 'Login', // Simplified from Dispatcher Login
    'login.user': 'Username',
    'login.pass': 'Password',
    'login.btn': 'Login',
    'login.error': 'Invalid credentials. Try demo/888888',
    
    'search.placeholder': 'Search Order, Plate or Address',
    'tab.all': 'All',
    'tab.delivery': 'Delivery',
    'tab.collection': 'Collection',
    
    'status.PENDING': 'Pending',
    'status.IN_PROGRESS': 'In Progress',
    'status.COMPLETED': 'Completed',
    'status.CANCELLED': 'Cancelled',
    
    'type.DELIVERY': 'Delivery',
    'type.COLLECTION': 'Collection',
    'type.SELF_SERVICE': 'Self-Service',
    
    'list.empty': 'No tasks available',
    'list.pickupTime': 'Est. Pickup: ',
    'list.returnTime': 'Actual Return: ',
    'list.schedReturnTime': 'Sched. Return: ',

    'detail.title': 'Task Details',
    'detail.taskId': 'Task No.',
    'detail.bookingId': 'Booking No.',
    'detail.status': 'Status',
    'detail.type': 'Type',
    
    'detail.customerSection': 'Customer & Booking',
    'detail.customerName': 'Customer',
    'detail.bookedModel': 'Booked Model',
    'detail.bookingPickupTime': 'Booking Pickup Time',
    'detail.pickupLoc': 'Pickup Location',
    'detail.navigate': 'Navigate',
    
    'detail.vehicleSection': 'Vehicle Assigned',
    'detail.plate': 'License Plate',
    'detail.model': 'Model',
    'detail.color': 'Color',
    'detail.fuel': 'Fuel',
    'detail.mileage': 'Mileage',

    'detail.returnSection': 'Return Status',
    'detail.estReturn': 'Est. Return',
    'detail.actReturn': 'Actual Return',
    'detail.returnLoc': 'Return Location',
    
    'detail.conditionSection': 'Return Condition',
    'detail.retMileage': 'Return Mileage',
    'detail.retFuel': 'Return Fuel',
    'detail.retPhoto': 'Return Photo',
    
    'detail.startDelivery': 'Start Delivery',
    'detail.startCollection': 'Start Collection',
    'detail.fuelWarning': 'Fuel lower than pickup level!',

    'form.delivery.title': 'Delivery Confirmation',
    'form.delivery.currentStatus': 'Current Vehicle Status',
    'form.delivery.guide': 'Please park the vehicle in the designated area and upload photos that clearly show the surroundings.',
    'form.delivery.step1': '1. Location Verification',
    'form.delivery.calibrated': 'Calibrated',
    'form.delivery.step2': '2. Parking Photo (Required)',
    'form.delivery.takePhoto': 'Take Photo',
    'form.delivery.step3': '3. Location Notes (Optional)',
    'form.delivery.notesPlaceholder': 'E.g., Parked near pillar D12, level B2...',
    'form.delivery.submit': 'Confirm Delivery',
    
    'form.collection.title': 'Vehicle Check & Collection',
    'form.collection.step1': '1. Condition Verification',
    'form.collection.guide': 'Compare customer photos with actual condition. Flag any inconsistencies.',
    'form.collection.consistent': 'Consistent',
    'form.collection.inconsistent': 'Mismatch',
    'form.collection.addPhoto': 'Add Proof Photo',
    'form.collection.notePlaceholder': 'Describe the issue...',
    'form.collection.viewCustomerPhoto': 'View Customer Photo',
    
    'form.collection.step2': '2. Preparation',
    'form.collection.prepGuide': 'After verification, perform cleaning/refurbishment and upload result photos.',
    'form.collection.uploadPrep': 'Upload Prep Photo',
    
    'form.collection.step3': '3. Conclusion',
    'form.collection.readyQuestion': 'Is vehicle ready for next rental?',
    'form.collection.submit': 'Complete Task',
    
    'item.vehicle': 'Vehicle Overall',
    'item.lights': 'Lights',
    'item.etc': 'ETC Device',
    'item.fuel': 'Fuel Level',
    'item.damage': 'Reported Damage',

    'detail.ready.yes': 'Yes',
    'detail.ready.no': 'No',
    'btn.submitting': 'Processing...',
    'btn.back': 'Back'
  },
  zh: {
    'app.title': 'JDM', // Changed to simple Tenant Name
    'login.title': '登录', // Simplified from 调度员登录
    'login.user': '账号',
    'login.pass': '密码',
    'login.btn': '登录',
    'login.error': '账号或密码错误。试用 demo/888888',

    'search.placeholder': '搜索订单号、车牌或地址',
    'tab.all': '全部',
    'tab.delivery': '送车任务',
    'tab.collection': '收车任务',
    
    'status.PENDING': '待处理',
    'status.IN_PROGRESS': '进行中',
    'status.COMPLETED': '已完成',
    'status.CANCELLED': '已取消',
    
    'type.DELIVERY': '送车',
    'type.COLLECTION': '取车',
    'type.SELF_SERVICE': '自助取还',
    
    'list.empty': '暂无任务',
    'list.pickupTime': '预计取车：',
    'list.returnTime': '实际还车：',
    'list.schedReturnTime': '预约还车：',

    'detail.title': '任务详情',
    'detail.taskId': '任务编号',
    'detail.bookingId': '预订订单号',
    'detail.status': '任务状态',
    'detail.type': '任务类型',
    
    'detail.customerSection': '客户与预订信息',
    'detail.customerName': '租车客户',
    'detail.bookedModel': '预订车型',
    'detail.bookingPickupTime': '预订取车时间',
    'detail.pickupLoc': '取车位置',
    'detail.navigate': '导航',
    
    'detail.vehicleSection': '分配车辆信息',
    'detail.plate': '车牌号',
    'detail.model': '品牌车型',
    'detail.color': '颜色',
    'detail.fuel': '燃油',
    'detail.mileage': '里程',

    'detail.returnSection': '还车信息',
    'detail.estReturn': '预计还车',
    'detail.actReturn': '实际还车',
    'detail.returnLoc': '还车位置',
    
    'detail.conditionSection': '车辆状况',
    'detail.retMileage': '还车里程',
    'detail.retFuel': '还车油量',
    'detail.retPhoto': '还车主图',
    
    'detail.startDelivery': '开始送车',
    'detail.startCollection': '开始收车',
    'detail.fuelWarning': '低于取车时油量！',

    'form.delivery.title': '车辆投递确认',
    'form.delivery.currentStatus': '当前车辆状态',
    'form.delivery.guide': '请将车辆停放至指定位置，并上传能够清晰反映周边环境的照片。',
    'form.delivery.step1': '1. 车辆位置定位',
    'form.delivery.calibrated': '已自动校准',
    'form.delivery.step2': '2. 拍摄停车照片 (必填)',
    'form.delivery.takePhoto': '拍摄照片',
    'form.delivery.step3': '3. 位置备注 (选填)',
    'form.delivery.notesPlaceholder': '例如：停在B2层D区12号柱子旁...',
    'form.delivery.submit': '确认投递完成',
    
    'form.collection.title': '车辆验车与收车',
    'form.collection.step1': '1. 车况核验',
    'form.collection.guide': '请核对客户还车图片与现场车况是否一致。如有不一致，请拍照并备注。',
    'form.collection.consistent': '一致',
    'form.collection.inconsistent': '不一致',
    'form.collection.addPhoto': '拍摄异常照片',
    'form.collection.notePlaceholder': '请描述异常情况...',
    'form.collection.viewCustomerPhoto': '查看客户照片',
    
    'form.collection.step2': '2. 车辆整备',
    'form.collection.prepGuide': '核验完成后，请进行车辆清洁与整备，并上传整备后的照片。',
    'form.collection.uploadPrep': '上传整备照片',
    
    'form.collection.step3': '3. 收车结论',
    'form.collection.readyQuestion': '车况是否正常，可支持下一单履约？',
    'form.collection.submit': '确认收车',

    'item.vehicle': '车辆整体',
    'item.lights': '灯光检查',
    'item.etc': 'ETC设备',
    'item.fuel': '油量水平',
    'item.damage': '车损情况',

    'detail.ready.yes': '是',
    'detail.ready.no': '否',
    'btn.submitting': '处理中...',
    'btn.back': '返回'
  }
};

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
}>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh');

  const t = (key: keyof typeof translations['en']) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);


import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

const translations = {
  en: {
    'app.title': 'FleetEdge', 
    'detail.equipSection': 'Additional Equipment',
    'detail.equipNone': 'None',
    'detail.confirmStartTitle': 'Confirm Start Task',
    'detail.confirmStartMsg': 'Once started, this task will be locked to you. Other dispatchers will not be able to operate it. Proceed?',
    'btn.cancel': 'Cancel',
    'btn.confirm': 'Confirm',
    'form.parkingPhotos': 'Parking Environment Photos',
    'form.addParkingPhoto': 'Add Parking Photo',
    'form.fuelLevelLabel': 'Fuel Level (N/8)',
    // ... Existing keys ...
    'login.title': 'Login', 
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
    'form.delivery.title': 'Delivery Confirmation',
    'form.delivery.currentStatus': 'Current Vehicle Status',
    'form.delivery.step1': '1. Location Verification',
    'form.delivery.calibrated': 'Calibrated',
    'form.location.reserved': 'Customer Reserved Location: ',
    'form.delivery.step2': '2. Vehicle Condition',
    'form.delivery.section.exterior': 'Vehicle Exterior',
    'form.delivery.section.lights': 'Lights Check',
    'form.delivery.photo.front': 'Front',
    'form.delivery.photo.rear': 'Rear',
    'form.delivery.photo.left': 'Left Side',
    'form.delivery.photo.right': 'Right Side',
    'form.delivery.photo.lightFront': 'Front Lights',
    'form.delivery.photo.lightRear': 'Rear Lights',
    'form.delivery.photo.dashboard': 'Dashboard',
    'form.photoGuide': 'Photo Guide',
    'form.damage.title': 'Damage Report',
    'form.damage.desc': 'Damage Description',
    'form.damage.placeholder': 'Describe any scratches, dents...',
    'form.damage.photos': 'Additional Car Photos',
    'form.damage.addPhoto': 'Add Photo',
    'form.delivery.step3': '3. Parking Environment Photos',
    'form.delivery.takePhoto': 'Take Photo',
    'form.delivery.step4': '4. Location Notes (Optional)',
    'form.delivery.notesPlaceholder': 'E.g., Parked near pillar D12...',
    'form.delivery.submit': 'Confirm Delivery',
    
    // Collection Form - Updated for New Screenshot Layout
    'form.collection.title': 'Vehicle Check & Collection',
    'form.collection.step1Title': '1. Vehicle Check',
    'form.collection.step1Guide': 'Compare with customer photos. Toggle consistency.',
    
    'form.collection.section.body': 'Vehicle Body',
    'form.collection.section.lights': 'Lights Check',

    'form.collection.label.left45': 'Left 45°',
    'form.collection.label.right45': 'Right 45°',
    'form.collection.label.front45': 'Front 45°',
    'form.collection.label.rear45': 'Rear 45°',
    'form.collection.label.lightFront': 'Front Lights',
    'form.collection.label.lightRear': 'Rear Lights',

    'form.collection.col.customer': 'Customer Photo',
    'form.collection.col.verify': 'Verification Photo',
    
    'form.collection.consistent': 'Consistent',
    'form.collection.inconsistent': 'Inconsistent',
    'form.collection.exceptionPlaceholder': 'Please describe exceptions (e.g., dirty, items left)...',
    
    'form.collection.damageSection': 'Damage Report',
    'form.collection.damageLabel': 'Damage Photos',
    'form.collection.damagePlaceholder': 'Describe scratches, dents or structural damage...',
    'form.collection.addDamagePhoto': 'Add Photo',
    'form.collection.noCustomerDamage': 'Customer uploaded no damage photos',

    'form.collection.step2Title': '2. Vehicle Preparation',
    'form.collection.prepGuide': 'Clean and prepare vehicle. Upload photo.',
    'form.collection.uploadPrep': 'Upload Prep Photo',

    'form.collection.step3Title': '3. Conclusion',
    'form.collection.readyQuestion': 'Is vehicle ready for next rental?',
    
    'form.collection.submit': 'Confirm Collection',
    'detail.ready.yes': 'Yes',
    'detail.ready.no': 'No',
    'btn.submitting': 'Processing...',
    'btn.back': 'Back'
  },
  zh: {
    'app.title': 'FleetEdge', 
    'detail.equipSection': '附加设备与服务',
    'detail.equipNone': '无',
    'detail.confirmStartTitle': '确认开始任务',
    'detail.confirmStartMsg': '确认后，此任务将锁定为您正在处理。其他调度员将无法再次领取或操作。是否继续？',
    'btn.cancel': '取消',
    'btn.confirm': '确认开始',
    'form.parkingPhotos': '停车环境照片',
    'form.addParkingPhoto': '添加环境照片',
    'form.fuelLevelLabel': '燃油油位 (N/8)',
    // ... Existing keys ...
    'login.title': '登录', 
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
    'detail.conditionSection': '还车状况',
    'detail.retMileage': '还车里程',
    'detail.retFuel': '还车油量',
    'detail.retPhoto': '还车照片',
    'detail.startDelivery': '开始送车',
    'detail.startCollection': '开始收车',
    'form.delivery.title': '车辆投递确认',
    'form.delivery.currentStatus': '当前车辆状态',
    'form.delivery.step1': '1. 车辆位置定位',
    'form.delivery.calibrated': '已自动校准',
    'form.location.reserved': '客户预订位置：',
    'form.delivery.step2': '2. 车辆状况留底',
    'form.delivery.section.exterior': '车辆外观',
    'form.delivery.section.lights': '灯光检查',
    'form.delivery.photo.front': '车头正前',
    'form.delivery.photo.rear': '车尾正后',
    'form.delivery.photo.left': '车身左侧',
    'form.delivery.photo.right': '车身右侧',
    'form.delivery.photo.lightFront': '前大灯',
    'form.delivery.photo.lightRear': '后尾灯',
    'form.delivery.photo.dashboard': '仪表盘/里程',
    'form.photoGuide': '拍照指引',
    'form.damage.title': '损伤报告',
    'form.damage.desc': '损伤描述',
    'form.damage.placeholder': '请描述任何划痕、凹陷或清洁度问题...',
    'form.damage.photos': '更多车辆照片',
    'form.damage.addPhoto': '添加照片',
    'form.delivery.step3': '3. 停车环境照片',
    'form.delivery.takePhoto': '拍摄照片',
    'form.delivery.step4': '4. 位置备注 (选填)',
    'form.delivery.notesPlaceholder': '例如：停在B2层D区12号柱子旁...',
    'form.delivery.submit': '确认投递完成',
    
    // Collection Form - Updated for New Screenshot Layout
    'form.collection.title': '车辆验车与收车',
    'form.collection.step1Title': '1. 车况核验',
    'form.collection.step1Guide': '请核对客户还车图片与现场车况是否一致。如有不一致，请拍照并备注。',
    
    'form.collection.section.body': '车辆整体',
    'form.collection.section.lights': '灯光检查',

    'form.collection.label.left45': '左边45°',
    'form.collection.label.right45': '右边45°',
    'form.collection.label.front45': '前面45°',
    'form.collection.label.rear45': '后面45°',
    'form.collection.label.lightFront': '灯光 (前)',
    'form.collection.label.lightRear': '灯光 (后)',

    'form.collection.col.customer': '客户图片',
    'form.collection.col.verify': '核验图片',
    
    'form.collection.consistent': '一致',
    'form.collection.inconsistent': '不一致',
    'form.collection.exceptionPlaceholder': '请描述异常项 (如：车辆脏污、遗留物品)...',
    
    'form.collection.damageSection': '损伤报告',
    'form.collection.damageLabel': '核验照片',
    'form.collection.damagePlaceholder': '请描述划痕、凹陷或清洁度问题...',
    'form.collection.addDamagePhoto': '添加照片',
    'form.collection.noCustomerDamage': '客户未上传车损照片',

    'form.collection.step2Title': '2. 车辆整备',
    'form.collection.prepGuide': '核验完成后，请进行车辆清洁与整备，并上传整备后的照片。',
    'form.collection.uploadPrep': '上传整备照片',

    'form.collection.step3Title': '3. 收车结论',
    'form.collection.readyQuestion': '车况是否正常，可支持下一单履约？',
    
    'form.collection.submit': '确认收车',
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

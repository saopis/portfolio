export type SectionCategory =
  | 'INTRODUCTION'
  | 'SOFTWARE DEVELOPMENT'
  | 'IT INFRASTRUCTURE'

export type Competency = {
  id: string
  title: string
  titleTh: string
  description: string
  icon: 'code' | 'network' | 'database' | 'shield'
}

export type SkillGroup = {
  title: string
  items: string[]
}

export type ProjectShot = {
  src: string
  alt: string
  caption: string
  role?: 'hero' | 'support'
}

export type ProjectPage = {
  id: string
  page: string
  category: SectionCategory
  title: string
  titleTh: string
  problem: string
  approach: string
  outcome: string
  flow: string[]
  shots?: ProjectShot[]
}

export type InfraIcon = 'network' | 'shield' | 'database'

export type InfraPage = {
  id: string
  page: string
  category: SectionCategory
  title: string
  titleTh: string
  summary: string
  stack: string[]
  icon: InfraIcon
  points: { label: string; detail: string }[]
}

export const profile = {
  nameTh: 'นายมะเสาพิส สูแว',
  nameEn: 'Mr. Masaopis Soowae',
  role: 'นักวิชาการคอมพิวเตอร์',
  organization: 'โรงพยาบาลปะนาเระ',
  taglineEn: 'Digital Health & Information Technology',
  taglineTh: 'จากงานโรงพยาบาลจริง สู่ระบบดิจิทัลที่เชื่อถือได้',
  phone: '0650456798',
  emails: ['masaopis@gmail.com', 'masaopis@moph.go.th'],
  education: 'ปริญญาตรี สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏนครศรีธรรมราช',
  experience: [
    {
      period: 'พ.ศ. 2561–2567',
      place: 'โรงพยาบาลบันนังสตา',
    },
    {
      period: 'พ.ศ. 2567–ปัจจุบัน',
      place: 'โรงพยาบาลปะนาเระ',
    },
  ],
  duties:
    'พัฒนาระบบสารสนเทศ สนับสนุนโครงสร้างพื้นฐาน IT ดูแลความมั่นคงปลอดภัยของระบบ รวมถึงการจัดการข้อมูลและรายงานเพื่อสนับสนุนการดำเนินงานของโรงพยาบาล',
  interest: 'สนใจนำ AI มาประยุกต์ใช้กับระบบโรงพยาบาล เพื่อยกระดับประสิทธิภาพและความน่าเชื่อถือของบริการดิจิทัล',
}

export const coverPortraitHighlights = {
  experience: {
    value: '6+',
    label: 'ปีประสบการณ์ IT โรงพยาบาล',
  },
  systems: {
    title: 'ผลงานระบบสารสนเทศ',
    value: 'มากกว่า +10 ระบบ',
    note: 'พัฒนาและดูแลให้ใช้งานจริง',
  },
}

export const competencies: Competency[] = [
  {
    id: 'software',
    title: 'Software Development',
    titleTh: 'พัฒนาซอฟต์แวร์',
    description: 'ออกแบบและพัฒนาระบบงานโรงพยาบาลให้ใช้งานจริง รองรับกระบวนการและลดงานเอกสาร',
    icon: 'code',
  },
  {
    id: 'infra',
    title: 'IT Infrastructure & Network',
    titleTh: 'โครงสร้างพื้นฐานและเครือข่าย',
    description: 'ดูแลเซิร์ฟเวอร์ ระบบเครือข่าย และการเชื่อมต่อบริการให้เสถียรและพร้อมใช้งาน',
    icon: 'network',
  },
  {
    id: 'data',
    title: 'Database & Data Analytics',
    titleTh: 'ฐานข้อมูลและการวิเคราะห์ข้อมูล',
    description: 'ออกแบบคิวรี ตรวจสอบข้อมูล และจัดทำรายงานเพื่อสนับสนุนการตัดสินใจ',
    icon: 'database',
  },
  {
    id: 'gov',
    title: 'IT Governance & Security',
    titleTh: 'ธรรมาภิบาลและความมั่นคงปลอดภัย',
    description: 'ควบคุมการเข้าถึง สำรองข้อมูล และกำหนดแนวทางความปลอดภัยของระบบสารสนเทศ',
    icon: 'shield',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend / Backend',
    items: ['React', 'TypeScript', 'PHP', 'Node.js', 'REST API'],
  },
  {
    title: 'Database',
    items: ['MySQL', 'SQL Server', 'SQL Query / Join', 'Data Validation'],
  },
  {
    title: 'Linux / Server / Virtualization',
    items: ['Linux', 'Proxmox VE', 'Virtual Machines', 'Resource Planning'],
  },
  {
    title: 'Network / Firewall / Backup',
    items: ['Sophos Firewall', 'LAN / VLAN', 'NAS Backup', 'Automated Backup'],
  },
  {
    title: 'Reporting / Data Processing',
    items: ['SQL Reporting', 'Cross-table Analysis', 'Operational Dashboards'],
  },
]

export const projects: ProjectPage[] = [
  {
    id: 'ipd',
    page: '08',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'IPD PAPERLESS SYSTEM',
    titleTh: 'ระบบเอกสารผู้ป่วยในแบบไร้กระดาษ',
    problem: 'เอกสาร IPD จำนวนมาก จัดเก็บและค้นหายาก ส่งผลต่อความต่อเนื่องของงานและพื้นที่จัดเก็บ',
    approach: 'ออกแบบกระบวนการดิจิทัลตั้งแต่บันทึก จัดเก็บ ไปจนถึงเรียกดูเอกสารในระบบ',
    outcome: 'ลดการใช้เอกสารกระดาษ เพิ่มความรวดเร็วในการค้นหา และสนับสนุนการทำงานของทีมคลินิก',
    flow: ['ปัญหาเอกสาร IPD', 'ออกแบบกระบวนการดิจิทัล', 'จัดเก็บและเรียกดู', 'ลดเอกสาร เพิ่มประสิทธิภาพ'],
    shots: [
      {
        src: '/projects/ipd/dashboard.jpg',
        alt: 'หน้าแดชบอร์ดระบบ IPD Paperless พร้อมแถบเมนูและสรุป Admit',
        caption: 'แดชบอร์ดและ Navbar ตามบทบาทงาน',
        role: 'hero',
      },
      {
        src: '/projects/ipd/assessment.jpg',
        alt: 'แบบประเมินสภาพผู้ป่วยแรกรับในระบบ IPD Paperless',
        caption: 'แบบประเมินแรกรับแบบดิจิทัล',
        role: 'support',
      },
      {
        src: '/projects/ipd/vitals.jpg',
        alt: 'บันทึกประวัติ สัญญาณชีพ และแผนภาพกายในระบบ IPD Paperless',
        caption: 'ประวัติผู้ป่วยและแผนภาพกาย',
        role: 'support',
      },
      {
        src: '/projects/ipd/orders.jpg',
        alt: 'หน้า Order and Index ของระบบ IPD Paperless แสดงคำสั่งการรักษาและ Progress Note',
        caption: 'Order & Index และ Progress Note',
        role: 'support',
      },
    ],
  },
  {
    id: 'appointment',
    page: '09',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'ONLINE APPOINTMENT SYSTEM',
    titleTh: 'ระบบนัดหมายออนไลน์',
    problem: 'การนัดหมายต้องอาศัยการประสานงานหลายจุด ทำให้ผู้รับบริการและเจ้าหน้าที่ใช้เวลามาก',
    approach: 'พัฒนาระบบจองและจัดการนัด พร้อมเชื่อมโยงกับระบบบริการของโรงพยาบาล',
    outcome: 'ลดภาระประสานงาน และอำนวยความสะดวกให้ผู้รับบริการเข้าถึงการนัดหมายได้ง่ายขึ้น',
    flow: ['จองและจัดการนัด', 'เชื่อมระบบบริการ', 'ลดการประสานงาน', 'สะดวกผู้รับบริการ'],
    shots: [
      {
        src: '/projects/appointment/booking.jpg',
        alt: 'หน้าจองคิวนัดหมายออนไลน์บนเดสก์ท็อปและมือถือ',
        caption: 'จองคิวผ่านเว็บ Desktop และ Mobile',
        role: 'hero',
      },
      {
        src: '/projects/appointment/calendar.jpg',
        alt: 'ปฏิทินการจองของระบบนัดหมายออนไลน์สำหรับเจ้าหน้าที่',
        caption: 'ปฏิทินการจองและสถานะคิว',
        role: 'support',
      },
      {
        src: '/projects/appointment/services.jpg',
        alt: 'หน้ารายการบริการของระบบนัดหมายออนไลน์',
        caption: 'จัดการรายการบริการและสีคิว',
        role: 'support',
      },
    ],
  },
  {
    id: 'queue',
    page: '10',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'QUEUE MANAGEMENT SYSTEM',
    titleTh: 'ระบบบริหารคิว',
    problem: 'ลำดับคิวและการเรียกคิวที่จุดบริการสร้างความสับสนและกระทบประสบการณ์ผู้รับบริการ',
    approach: 'พัฒนาระบบจัดลำดับคิว แสดงผล และเรียกคิวอย่างเป็นระบบในแต่ละจุดบริการ',
    outcome: 'ลดความสับสน บริหารจุดบริการได้ชัดเจน และช่วยให้การไหลของงานราบรื่นขึ้น',
    flow: ['จัดลำดับคิว', 'แสดงผลและเรียกคิว', 'ลดความสับสน', 'บริหารจุดบริการ'],
    shots: [
      {
        src: '/projects/queue/display.jpg',
        alt: 'จอแสดงคิวจุดซักประวัติผู้ป่วยนอก ระบบบริหารคิว',
        caption: 'จอแสดงคิวและสื่อความรู้ที่จุดบริการ',
        role: 'hero',
      },
      {
        src: '/projects/queue/calling.jpg',
        alt: 'การแจ้งเตือนเรียกคิวไปยังโต๊ะบริการในระบบบริหารคิว',
        caption: 'หน้าจอเรียกคิวแบบเรียลไทม์',
        role: 'support',
      },
      {
        src: '/projects/queue/onsite.jpg',
        alt: 'การใช้งานระบบบริหารคิวจริงที่งานผู้ป่วยนอกโรงพยาบาลปะนาเระ',
        caption: 'ติดตั้งและใช้งานจริงในโรงพยาบาล',
        role: 'support',
      },
      {
        src: '/projects/queue/console.jpg',
        alt: 'แดชบอร์ดจัดการคิวซักประวัติแบบเรียลไทม์ในระบบบริหารคิว',
        caption: 'คอนโซลเรียกคิวและติดตามสถานะ',
        role: 'support',
      },
    ],
  },
  {
    id: 'eslip',
    page: '11',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'E-SLIP SYSTEM',
    titleTh: 'ระบบสลิปเงินเดือนอิเล็กทรอนิกส์',
    problem: 'การพิมพ์และจัดเก็บสลิปกระดาษเพิ่มต้นทุนและภาระในการค้นหาภายหลัง',
    approach: 'อัปโหลดข้อมูล สร้างและจัดเก็บ e-Slip ในระบบ พร้อมตรวจรายการและเรียกดูย้อนหลังได้',
    outcome: 'ลดการใช้กระดาษ และรองรับการตรวจสอบรายการอย่างเป็นระบบ',
    flow: ['อัปโหลดและสร้าง e-Slip', 'ตรวจรายการ', 'ค้นหาและเรียกดู', 'ดาวน์โหลด PDF'],
    shots: [
      {
        src: '/projects/eslip/upload.jpg',
        alt: 'หน้าอัปโหลดไฟล์ Excel เพื่อสร้างสลิปเงินเดือนในระบบ e-Slip',
        caption: 'อัปโหลด Excel และตรวจสอบข้อมูล',
        role: 'hero',
      },
      {
        src: '/projects/eslip/list.jpg',
        alt: 'หน้ารายการสลิปของฉันในระบบ e-Slip',
        caption: 'รายการสลิปและการค้นหาย้อนหลัง',
        role: 'support',
      },
      {
        src: '/projects/eslip/detail.jpg',
        alt: 'หน้ารายละเอียดสลิปเงินเดือนและปุ่มดาวน์โหลด PDF',
        caption: 'รายละเอียดสลิปและดาวน์โหลด PDF',
        role: 'support',
      },
    ],
  },
  {
    id: 'asset',
    page: '12',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'ASSET MANAGEMENT SYSTEM',
    titleTh: 'ระบบบริหารครุภัณฑ์',
    problem: 'ข้อมูลครุภัณฑ์กระจายและติดตามสถานะได้ยาก ส่งผลต่อการบริหารทรัพย์สิน',
    approach: 'จัดทำทะเบียนครุภัณฑ์ ติดตามสถานะ และบันทึกประวัติการใช้งานในระบบ',
    outcome: 'มองเห็นสถานะทรัพย์สินได้ชัดขึ้น และสนับสนุนการบริหารจัดการอย่างต่อเนื่อง',
    flow: ['ทะเบียนครุภัณฑ์', 'ติดตามสถานะ', 'ประวัติการใช้งาน', 'บริหารทรัพย์สิน'],
    shots: [
      {
        src: '/projects/asset/list.jpg',
        alt: 'หน้ารายการครุภัณฑ์พร้อมสรุปสถานะและตารางค้นหาในระบบบริหารครุภัณฑ์',
        caption: 'ทะเบียนครุภัณฑ์และสรุปสถานะการใช้งาน',
        role: 'hero',
      },
      {
        src: '/projects/asset/search.jpg',
        alt: 'หน้าค้นหาครุภัณฑ์แบบการ์ดแนวนอนพร้อมปุ่มแจ้งซ่อมในระบบบริหารครุภัณฑ์',
        caption: 'ค้นหาครุภัณฑ์และดำเนินการจากการ์ด',
        role: 'support',
      },
      {
        src: '/projects/asset/detail.jpg',
        alt: 'หน้ารายละเอียดครุภัณฑ์แสดงข้อมูลทรัพย์สินและค่าเสื่อมในระบบบริหารครุภัณฑ์',
        caption: 'รายละเอียดครุภัณฑ์และการแจ้งซ่อม',
        role: 'support',
      },
      {
        src: '/projects/asset/sets.jpg',
        alt: 'หน้าจัดการชุดอุปกรณ์แบบการ์ดในระบบบริหารครุภัณฑ์',
        caption: 'จัดการชุดอุปกรณ์ตามจุดให้บริการ',
        role: 'support',
      },
    ],
  },
  {
    id: 'inventory',
    page: '13',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'INVENTORY MANAGEMENT SYSTEM',
    titleTh: 'ระบบจัดการคลังวัสดุ',
    problem:
      'การรับเข้า เบิกจ่าย และติดตามคงคลังวัสดุกระจายหลายขั้นตอน ทำให้ตรวจสอบยอดและประวัติการเคลื่อนไหวได้ยาก',
    approach:
      'รวมทะเบียนวัสดุ ยอดคงเหลือ การรับเข้า เบิกใช้งาน และบันทึกการเคลื่อนไหวไว้ในศูนย์กลางเดียว',
    outcome: 'มองเห็นสต็อกและประวัติรับ-เบิกได้ชัดเจน สนับสนุนการวางแผนจัดซื้อและควบคุมคลังอย่างต่อเนื่อง',
    flow: ['ทะเบียนวัสดุ', 'รับเข้าคลัง', 'เบิกใช้งาน', 'ติดตามการเคลื่อนไหว'],
    shots: [
      {
        src: '/projects/inventory/balance.jpg',
        alt: 'หน้ายอดคงเหลือวัสดุในคลังงานเทคโนโลยีสารสนเทศ พร้อมปุ่มตัดและจัดการสต็อก',
        caption: 'ยอดคงเหลือและแจ้งเตือนขั้นต่ำ',
        role: 'hero',
      },
      {
        src: '/projects/inventory/materials.jpg',
        alt: 'หน้าจัดการวัสดุแสดงรายการ SKU ประเภท และราคามาตรฐานในระบบคลังวัสดุ',
        caption: 'ทะเบียนวัสดุและ SKU',
        role: 'support',
      },
      {
        src: '/projects/inventory/receive.jpg',
        alt: 'ฟอร์มนำเข้าวัสดุพร้อมเลขที่ใบสั่งซื้อและรายการรับเข้าในระบบคลังวัสดุ',
        caption: 'รับเข้าวัสดุตามใบสั่งซื้อ',
        role: 'support',
      },
      {
        src: '/projects/inventory/withdraw.jpg',
        alt: 'ฟอร์มเบิกใช้งานวัสดุพร้อมเลือกรายการและจำนวนเบิกในระบบคลังวัสดุ',
        caption: 'เบิกใช้งานวัสดุจากคลัง',
        role: 'support',
      },
      {
        src: '/projects/inventory/movement.jpg',
        alt: 'หน้าประวัติการเคลื่อนไหววัสดุแสดงรับเข้าและจำนวนที่อนุมัติในระบบคลังวัสดุ',
        caption: 'ติดตามการเคลื่อนไหวและสถานะอนุมัติ',
        role: 'support',
      },
    ],
  },
  {
    id: 'maintenance',
    page: '14',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'MAINTENANCE MANAGEMENT SYSTEM',
    titleTh: 'ระบบแจ้งซ่อมและบำรุงรักษา',
    problem: 'การแจ้งซ่อมและการติดตามสถานะงานบำรุงรักษายังขาดศูนย์กลางที่ชัดเจน',
    approach: 'พัฒนาระบบแจ้งซ่อม มอบหมายงาน ติดตามสถานะ และเก็บประวัติการบำรุงรักษา',
    outcome: 'ติดตามงานซ่อมได้ต่อเนื่อง และมีประวัติบำรุงรักษาเพื่อการวางแผนต่อไป',
    flow: ['แจ้งซ่อม', 'มอบหมายงาน', 'ติดตามสถานะ', 'ประวัติบำรุงรักษา'],
    shots: [
      {
        src: '/projects/maintenance/queue.jpg',
        alt: 'หน้าคิวซ่อมทั้งหมดแสดงรายการแจ้งซ่อมและสถานะงานในระบบแจ้งซ่อมและบำรุงรักษา',
        caption: 'คิวซ่อมและติดตามสถานะงาน',
        role: 'hero',
      },
      {
        src: '/projects/maintenance/report.jpg',
        alt: 'ฟอร์มแจ้งซ่อมครุภัณฑ์พร้อมแนบรูปและมอบหมายช่างในระบบแจ้งซ่อม',
        caption: 'แจ้งซ่อมและมอบหมายช่าง',
        role: 'support',
      },
      {
        src: '/projects/maintenance/search.jpg',
        alt: 'หน้าค้นหาครุภัณฑ์พร้อมปุ่มแจ้งซ่อมจากการ์ดอุปกรณ์',
        caption: 'ค้นหาครุภัณฑ์และแจ้งซ่อมจากจุดใช้งาน',
        role: 'support',
      },
      {
        src: '/projects/maintenance/update.jpg',
        alt: 'ฟอร์มบันทึกข้อมูลการซ่อม SLA และผลการแก้ไขในระบบงานซ่อม',
        caption: 'บันทึก SLA และผลการซ่อม',
        role: 'support',
      },
      {
        src: '/projects/maintenance/detail.jpg',
        alt: 'หน้ารายละเอียดการซ่อมพร้อมผลการซ่อมและค่าใช้จ่าย',
        caption: 'รายละเอียดงานซ่อมและผลลัพธ์',
        role: 'support',
      },
      {
        src: '/projects/maintenance/approval.jpg',
        alt: 'รายงานใบขออนุมัติการซ่อมในรูปแบบ PDF จากระบบแจ้งซ่อม',
        caption: 'ใบขออนุมัติการซ่อม (PDF)',
        role: 'support',
      },
    ],
  },
  {
    id: 'website',
    page: '15',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'PANARE HOSPITAL WEBSITE',
    titleTh: 'เว็บไซต์โรงพยาบาลปะนาเระ',
    problem:
      'ช่องทางสื่อสารกับประชาชนและข้อมูลบริการกระจัดกระจาย ทำให้ประชาชนติดตามข่าวสารและบริการของโรงพยาบาลได้ยาก',
    approach:
      'พัฒนาเว็บไซต์หลักที่รวมข่าวสาร กิจกรรม เนื้อหาเกี่ยวกับโรงพยาบาล และลิงก์บริการออนไลน์บนโดเมนกระทรวงสาธารณสุข',
    outcome:
      'ประชาชนเข้าถึงข้อมูลโรงพยาบาลและบริการได้จากจุดเดียว สนับสนุนการสื่อสารและความโปร่งใสของหน่วยบริการ',
    flow: ['หน้าหลักและข่าว', 'กิจกรรม', 'เกี่ยวกับโรงพยาบาล', 'ลิงก์บริการออนไลน์'],
    shots: [
      {
        src: '/projects/website/home.jpg',
        alt: 'หน้าหลักเว็บไซต์โรงพยาบาลปะนาเระโหมดสว่าง แสดงแบนเนอร์ผู้อำนวยการและเมนูบริการ',
        caption: 'หน้าหลัก (โหมดสว่าง)',
        role: 'hero',
      },
      {
        src: '/projects/website/home-dark.jpg',
        alt: 'หน้าหลักเว็บไซต์โรงพยาบาลปะนาเระโหมดมืด แสดงแบนเนอร์ต้อนรับและเมนูนำทาง',
        caption: 'หน้าหลัก (โหมดมืด)',
        role: 'support',
      },
      {
        src: '/projects/website/activities.jpg',
        alt: 'หน้ากิจกรรมโหมดสว่างของโรงพยาบาลปะนาเระ แสดงการ์ดกิจกรรมแบบกริดพร้อมวันที่',
        caption: 'กิจกรรม (โหมดสว่าง)',
        role: 'support',
      },
      {
        src: '/projects/website/activities-dark.jpg',
        alt: 'หน้ากิจกรรมโหมดมืดของโรงพยาบาลปะนาเระ แสดงการ์ดกิจกรรมพร้อมภาพประกอบ',
        caption: 'กิจกรรม (โหมดมืด)',
        role: 'support',
      },
      {
        src: '/projects/website/news.jpg',
        alt: 'หน้าประชาสัมพันธ์โหมดสว่าง พร้อมแท็บทั่วไป สมัครงาน และประกาศ',
        caption: 'ประชาสัมพันธ์ (โหมดสว่าง)',
        role: 'support',
      },
      {
        src: '/projects/website/news-dark.jpg',
        alt: 'หน้าประชาสัมพันธ์โหมดมืด พร้อมรายการประกาศและแท็บหมวดหมู่',
        caption: 'ประชาสัมพันธ์ (โหมดมืด)',
        role: 'support',
      },
      {
        src: '/projects/website/vision.jpg',
        alt: 'หน้าวิสัยทัศน์และพันธกิจโรงพยาบาลปะนาเระโหมดมืด พร้อมค่านิยม MOPH',
        caption: 'วิสัยทัศน์และพันธกิจ',
        role: 'support',
      },
      {
        src: '/projects/website/history.jpg',
        alt: 'หน้าประวัติโรงพยาบาลปะนาเระโหมดสว่าง พร้อมภาพอาคารและเนื้อหาประวัติ',
        caption: 'ประวัติ (โหมดสว่าง)',
        role: 'support',
      },
      {
        src: '/projects/website/history-dark.jpg',
        alt: 'หน้าประวัติโรงพยาบาลปะนาเระโหมดมืด พร้อมภาพอาคารและเนื้อหาประวัติ',
        caption: 'ประวัติ (โหมดมืด)',
        role: 'support',
      },
    ],
  },
]

export const infraPages: InfraPage[] = [
  {
    id: 'server',
    page: '05',
    category: 'IT INFRASTRUCTURE',
    title: 'SERVER & VIRTUALIZATION',
    titleTh: 'เซิร์ฟเวอร์และการจำลองเสมือน',
    summary:
      'บริหารทรัพยากรเซิร์ฟเวอร์ผ่าน Proxmox VE แยกบริการเป็น VM และจัดสรรทรัพยากรให้พร้อมรองรับระบบโรงพยาบาล',
    stack: ['Proxmox VE', 'Virtual Machines', 'Resource Planning'],
    icon: 'network',
    points: [
      {
        label: 'Hypervisor',
        detail: 'Proxmox VE สำหรับจัดการโฮสต์และเครื่องเสมือน',
      },
      {
        label: 'Virtual Machines',
        detail: 'แยกบริการตามบทบาทงาน พร้อมระบบปฏิบัติการที่เหมาะสมกับแต่ละ VM',
      },
      {
        label: 'Resource Planning',
        detail: 'จัดสรร CPU, RAM และ Storage ให้สอดคล้องกับภาระของระบบโรงพยาบาล',
      },
    ],
  },
  {
    id: 'backup',
    page: '06',
    category: 'IT INFRASTRUCTURE',
    title: 'BACKUP & NETWORK SECURITY',
    titleTh: 'สำรองข้อมูลและความปลอดภัยเครือข่าย',
    summary:
      'สำรองข้อมูลอัตโนมัติไปยัง NAS และควบคุมเครือข่ายด้วย Firewall เพื่อลดความเสี่ยงและรักษาความต่อเนื่องของบริการ',
    stack: ['NAS Backup', 'Sophos Firewall', 'Auto Recovery'],
    icon: 'shield',
    points: [
      {
        label: 'Auto Backup',
        detail: 'กำหนดรอบสำรองข้อมูลอัตโนมัติไปยัง NAS',
      },
      {
        label: 'NAS Storage',
        detail: 'จัดเก็บสำเนาข้อมูลเพื่อรองรับการกู้คืนเมื่อจำเป็น',
      },
      {
        label: 'Sophos Firewall',
        detail: 'กำหนดกฎ Firewall และควบคุมการเชื่อมต่อระหว่างเครือข่าย',
      },
    ],
  },
  {
    id: 'analytics',
    page: '07',
    category: 'IT INFRASTRUCTURE',
    title: 'DATABASE & DATA ANALYTICS',
    titleTh: 'ฐานข้อมูลและการวิเคราะห์ข้อมูล',
    summary:
      'ใช้ SQL เชื่อมข้อมูลหลายตาราง ตรวจสอบความถูกต้อง และจัดทำรายงานสนับสนุนการตัดสินใจของผู้บริหารและทีมปฏิบัติการ',
    stack: ['SQL & Joins', 'Data Validation', 'Reporting'],
    icon: 'database',
    points: [
      {
        label: 'SQL & Joins',
        detail: 'ดึงและเชื่อมข้อมูลจากหลายตารางอย่างมีระบบ',
      },
      {
        label: 'Data Validation',
        detail: 'ตรวจสอบความครบถ้วนและความสอดคล้องของข้อมูล',
      },
      {
        label: 'Decision Support',
        detail: 'จัดทำรายงานที่ช่วยสนับสนุนการตัดสินใจในงานโรงพยาบาล',
      },
    ],
  },
]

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
}

export type InfraPage = {
  id: string
  page: string
  category: SectionCategory
  title: string
  titleTh: string
  summary: string
  points: { label: string; detail: string }[]
}

export const profile = {
  nameTh: 'นายมะเสาพิส สูแว',
  nameEn: 'Mr. Masaopis Soowae',
  role: 'นักวิชาการคอมพิวเตอร์',
  organization: 'โรงพยาบาลกะพ้อ',
  taglineEn: 'Digital Healthcare Transformation',
  taglineTh: 'จากงานโรงพยาบาลจริง สู่ระบบดิจิทัลที่เชื่อถือได้',
  phone: '0650456798',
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
    value: '6 ระบบ',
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
    page: '05',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'IPD PAPERLESS SYSTEM',
    titleTh: 'ระบบเอกสารผู้ป่วยในแบบไร้กระดาษ',
    problem: 'เอกสาร IPD จำนวนมาก จัดเก็บและค้นหายาก ส่งผลต่อความต่อเนื่องของงานและพื้นที่จัดเก็บ',
    approach: 'ออกแบบกระบวนการดิจิทัลตั้งแต่บันทึก จัดเก็บ ไปจนถึงเรียกดูเอกสารในระบบ',
    outcome: 'ลดการใช้เอกสารกระดาษ เพิ่มความรวดเร็วในการค้นหา และสนับสนุนการทำงานของทีมคลินิก',
    flow: ['ปัญหาเอกสาร IPD', 'ออกแบบกระบวนการดิจิทัล', 'จัดเก็บและเรียกดู', 'ลดเอกสาร เพิ่มประสิทธิภาพ'],
  },
  {
    id: 'appointment',
    page: '06',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'ONLINE APPOINTMENT SYSTEM',
    titleTh: 'ระบบนัดหมายออนไลน์',
    problem: 'การนัดหมายต้องอาศัยการประสานงานหลายจุด ทำให้ผู้รับบริการและเจ้าหน้าที่ใช้เวลามาก',
    approach: 'พัฒนาระบบจองและจัดการนัด พร้อมเชื่อมโยงกับระบบบริการของโรงพยาบาล',
    outcome: 'ลดภาระประสานงาน และอำนวยความสะดวกให้ผู้รับบริการเข้าถึงการนัดหมายได้ง่ายขึ้น',
    flow: ['จองและจัดการนัด', 'เชื่อมระบบบริการ', 'ลดการประสานงาน', 'สะดวกผู้รับบริการ'],
  },
  {
    id: 'queue',
    page: '07',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'QUEUE MANAGEMENT SYSTEM',
    titleTh: 'ระบบบริหารคิว',
    problem: 'ลำดับคิวและการเรียกคิวที่จุดบริการสร้างความสับสนและกระทบประสบการณ์ผู้รับบริการ',
    approach: 'พัฒนาระบบจัดลำดับคิว แสดงผล และเรียกคิวอย่างเป็นระบบในแต่ละจุดบริการ',
    outcome: 'ลดความสับสน บริหารจุดบริการได้ชัดเจน และช่วยให้การไหลของงานราบรื่นขึ้น',
    flow: ['จัดลำดับคิว', 'แสดงผลและเรียกคิว', 'ลดความสับสน', 'บริหารจุดบริการ'],
  },
  {
    id: 'eslip',
    page: '08',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'E-SLIP SYSTEM',
    titleTh: 'ระบบใบเสร็จอิเล็กทรอนิกส์',
    problem: 'การพิมพ์และจัดเก็บใบเสร็จกระดาษเพิ่มต้นทุนและภาระในการค้นหาภายหลัง',
    approach: 'สร้างและจัดเก็บ e-Slip ในระบบ พร้อมตรวจรายการและเรียกดูย้อนหลังได้',
    outcome: 'ลดการใช้กระดาษ และรองรับการตรวจสอบรายการอย่างเป็นระบบ',
    flow: ['สร้างและจัดเก็บ e-Slip', 'ตรวจรายการ', 'ค้นหาและเรียกดู', 'ลดกระดาษ'],
  },
  {
    id: 'asset',
    page: '09',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'ASSET MANAGEMENT SYSTEM',
    titleTh: 'ระบบบริหารครุภัณฑ์',
    problem: 'ข้อมูลครุภัณฑ์กระจายและติดตามสถานะได้ยาก ส่งผลต่อการบริหารทรัพย์สิน',
    approach: 'จัดทำทะเบียนครุภัณฑ์ ติดตามสถานะ และบันทึกประวัติการใช้งานในระบบ',
    outcome: 'มองเห็นสถานะทรัพย์สินได้ชัดขึ้น และสนับสนุนการบริหารจัดการอย่างต่อเนื่อง',
    flow: ['ทะเบียนครุภัณฑ์', 'ติดตามสถานะ', 'ประวัติการใช้งาน', 'บริหารทรัพย์สิน'],
  },
  {
    id: 'maintenance',
    page: '10',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'MAINTENANCE MANAGEMENT SYSTEM',
    titleTh: 'ระบบแจ้งซ่อมและบำรุงรักษา',
    problem: 'การแจ้งซ่อมและการติดตามสถานะงานบำรุงรักษายังขาดศูนย์กลางที่ชัดเจน',
    approach: 'พัฒนาระบบแจ้งซ่อม มอบหมายงาน ติดตามสถานะ และเก็บประวัติการบำรุงรักษา',
    outcome: 'ติดตามงานซ่อมได้ต่อเนื่อง และมีประวัติบำรุงรักษาเพื่อการวางแผนต่อไป',
    flow: ['แจ้งซ่อม', 'มอบหมายงาน', 'ติดตามสถานะ', 'ประวัติบำรุงรักษา'],
  },
]

export const infraPages: InfraPage[] = [
  {
    id: 'server',
    page: '11',
    category: 'IT INFRASTRUCTURE',
    title: 'SERVER & VIRTUALIZATION',
    titleTh: 'เซิร์ฟเวอร์และการจำลองเสมือน',
    summary:
      'บริหารทรัพยากรเซิร์ฟเวอร์ผ่าน Proxmox VE เพื่อแยกบริการเป็น Virtual Machines และจัดสรร CPU / RAM / Storage ให้เหมาะสมกับภาระงาน',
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
    page: '12',
    category: 'IT INFRASTRUCTURE',
    title: 'BACKUP & NETWORK SECURITY',
    titleTh: 'สำรองข้อมูลและความปลอดภัยเครือข่าย',
    summary:
      'วางแนวทางสำรองข้อมูลอัตโนมัติไปยัง NAS และควบคุมการเชื่อมต่อเครือข่ายผ่าน Sophos Firewall เพื่อลดความเสี่ยงและรักษาความต่อเนื่องของบริการ',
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
    page: '13',
    category: 'IT INFRASTRUCTURE',
    title: 'DATABASE & DATA ANALYTICS',
    titleTh: 'ฐานข้อมูลและการวิเคราะห์ข้อมูล',
    summary:
      'ใช้ SQL เชื่อมข้อมูลหลายตาราง ตรวจสอบความถูกต้อง และจัดทำรายงานเพื่อสนับสนุนการตัดสินใจของผู้บริหารและทีมปฏิบัติการ',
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

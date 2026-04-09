<script>
  // ═══════════════════════════════════════════════════
  // DATA
  // ═══════════════════════════════════════════════════

  const INITIAL_QUESTIONS = [
    {
      id: 1,
      title: 'คำถามที่ 1: ทิศทางพลังงาน (Energy Orientation)',
      description: 'เมื่อคุณเผชิญกับสถานการณ์ใหม่หรือปัญหา คุณมีแนวโน้มจะ...',
      options: [
        { code: 'A', text: 'ถอยออกมา สังเกต วิเคราะห์เงียบ ๆ' },
        { code: 'B', text: 'เข้าไปมีส่วนร่วม สร้างปฏิสัมพันธ์' },
        { code: 'C', text: 'อ่านเกมก่อน ค่อย ๆ ปรับตัวตามบริบท' },
        { code: 'D', text: 'มองหาเป้าหมายหรือปัญหาที่ต้องแก้ไข' }
      ]
    },
    {
      id: 2,
      title: 'คำถามที่ 2: ตัวกรองการตัดสินใจ (Decision Filter)',
      description: 'สิ่งที่คุณกลัวที่สุดเมื่อต้องตัดสินใจคือ...',
      options: [
        { code: 'A', text: 'กลัวตัดสินใจผิดหลักการหรือไร้เหตุผล' },
        { code: 'B', text: 'กลัวทำให้คนอื่นผิดหวังหรือเจ็บปวด' },
        { code: 'C', text: 'กลัวสูญเสียอิสรภาพหรือถูกควบคุม' },
        { code: 'D', text: 'กลัวว่าทางเลือกนี้จะพาไปสู่ความล้มเหลว' }
      ]
    },
    {
      id: 3,
      title: 'คำถามที่ 3: รูปแบบการใช้ชีวิต (Lifestyle & Coping)',
      description: 'เมื่อสิ่งต่างๆ ไม่เป็นไปตามแผน คุณมักจะ...',
      options: [
        { code: 'A', text: 'หงุดหงิด อยากแก้ไขให้กลับมาเป็นระบบ' },
        { code: 'B', text: 'ถอยออกมา คิดใหม่ รอจังหวะที่ดีกว่า' },
        { code: 'C', text: 'ปรับตัวตามสถานการณ์ใหม่ ไปตามน้ำ' }
      ]
    }
  ];

  const PATHWAYS = {
    'A-A-A': { mbti: 'INTJ', enneagram: '5w6, 1w9', group: 'A', label: 'นักวางกลยุทธ์ผู้รอบรู้', questions: ['เมื่อวางแผน คุณชอบเผื่อเวลาเหลือหรือทำทุกอย่างให้เสร็จก่อนกำหนด?', 'เวลามีคนมาขัดจังหวะแผน คุณรู้สึกหงุดหงิดแค่ไหน?', 'คุณรู้สึกว่าตัวเอง "รู้" อะไรบางอย่างโดยไม่ต้องมีหลักฐานชัดเจนไหม?', 'คุณกังวลเรื่องความปลอดภัยหรือความถูกต้องมากกว่ากัน?', 'ในกลุ่ม คุณมักเป็นคนสรุปหรือปล่อยให้คนอื่นสรุป?'] },
    'A-A-B': { mbti: 'INTP', enneagram: '5w4, 5w6', group: 'A', label: 'นักวิเคราะห์ผู้แปลกใหม่', questions: ['คุณชอบสำรวจไอเดียใหม่ ๆ มากกว่าทำตามแผนที่วางไว้?', 'เวลามีคนบอกว่าคุณ "แปลก" คุณรู้สึกอย่างไร?', 'อะไรสำคัญกว่า: ความรู้ที่ลึกซึ้งในเรื่องเดียว หรือความรู้กว้าง ๆ หลายเรื่อง?', 'คุณรู้สึกอึดอัดเมื่อต้องแสดงอารมณ์ต่อหน้าคนอื่น?', 'คุณชอบศิลปะ/สุนทรียะ หรือชอบระบบ/ความปลอดภัย?'] },
    'A-A-C': { mbti: 'INTJ / INFJ', enneagram: '5w4, 4w5', group: 'A', label: 'ผู้หยั่งรู้ลึก', questions: ['คุณมักจะ "รู้ล่วงหน้า" ว่าอะไรจะเกิดขึ้นโดยไม่รู้ที่มา?', 'เวลาตัดสินใจ คุณให้น้ำหนักกับความรู้สึกภายในมากกว่าหลักการภายนอก?', 'คุณรู้สึกว่าตัวเองเป็น "สถาปนิก" หรือ "ที่ปรึกษา" มากกว่ากัน?', 'คุณกลัวการถูกกลืนหายไปในโลก หรือกลัวการไร้ความหมาย?', 'เวลาอยู่คนเดียว คุณรู้สึกเติมพลังหรือรู้สึกเหงา?'] },
    'A-B-A': { mbti: 'INFJ', enneagram: '1w2, 4w5', group: 'A', label: 'ผู้ชี้นำแห่งอุดมการณ์', questions: ['คุณรู้สึกผิดง่ายไหมเวลาทำอะไรไม่สมบูรณ์แบบ?', 'คุณมักจะรู้ว่าคนอื่นรู้สึกอย่างไรก่อนที่พวกเขาจะพูด?', 'เวลามีปัญหากับคนอื่น คุณมักจะโทษตัวเองก่อน?', 'คุณต้องการให้โลกดีขึ้น หรือต้องการให้ตัวเองพิเศษ?', 'คุณมีวิสัยทัศน์ที่อยากให้เกิดขึ้นในอนาคตชัดเจนแค่ไหน?'] },
    'A-B-B': { mbti: 'ISFJ', enneagram: '6w5, 9w1', group: 'A', label: 'ผู้พิทักษ์เงียบ', questions: ['คุณชอบทำงานเบื้องหลังมากกว่าเป็นผู้นำ?', 'เวลามีคนขอความช่วยเหลือ คุณมักจะตอบตกลงแม้จะเหนื่อย?', 'อะไรทำให้คุณรู้สึกมั่นคง: การมีเงินเก็บ หรือการมีคนรัก?', 'คุณระแวงคนอื่นก่อน หรือพยายามมองโลกในแง่ดีก่อน?', 'คุณจมอยู่กับรายละเอียดของอดีตบ่อยไหม?'] },
    'A-B-C': { mbti: 'ISFJ / INFJ', enneagram: '9w1, 2w1', group: 'A', label: 'ผู้ประสานความสงบ', questions: ['คุณหลีกเลี่ยงความขัดแย้งจนบางครั้งเก็บกด?', 'คุณรู้สึกว่าตัวเองหายไปในความต้องการของคนอื่น?', 'เวลามีคนทะเลาะกัน คุณพยายามไกล่เกลี่ยหรือเดินหนี?', 'คุณต้องการความสงบ หรือต้องการเป็นที่รักมากกว่ากัน?', 'คุณรู้สึกว่าตัวเองมีเอกลักษณ์ชัดเจน หรือกลมกลืนไปกับสิ่งแวดล้อม?'] },
    'A-C-A': { mbti: 'ISTP', enneagram: '5w6, 8w9', group: 'A', label: 'ช่างฝีมืออิสระ', questions: ['คุณชอบลงมือทำมากกว่าอ่านคู่มือ?', 'เวลามีปัญหาเฉพาะหน้า คุณแก้ไขได้อย่างรวดเร็ว?', 'คุณรู้สึกอึดอัดเมื่อต้องอยู่ในกฎเกณฑ์ที่เข้มงวด?', 'คุณถอยออกมาวิเคราะห์ หรือลงมือจัดการทันที?', 'คุณมีความอดทนต่อความเจ็บปวดทางร่างกายสูง?'] },
    'A-C-B': { mbti: 'INTP / ISTP', enneagram: '5w4, 5w6', group: 'A', label: 'นักทดลองสันโดษ', questions: ['คุณชอบวิเคราะห์ระบบหรือกลไกการทำงานของสิ่งของ?', 'คุณรู้สึกว่าตัวเองมีโลกภายในที่คนอื่นเข้าถึงยาก?', 'เวลาเบื่อ คุณชอบคิดค้นอะไรใหม่ ๆ หรือซ่อมแซมอะไร?', 'คุณใช้สัญชาตญาณ (N) หรือประสาทสัมผัส (S) มากกว่าในการแก้ปัญหา?', 'คุณมองเห็นภาพรวมก่อน หรือมองเห็นรายละเอียดทีละส่วน?'] },
    'A-C-C': { mbti: 'ISTP / ISFP', enneagram: '9w8, 4w5', group: 'A', label: 'ศิลปินแห่งความเงียบ', questions: ['คุณแสดงอารมณ์ผ่านการกระทำมากกว่าคำพูด?', 'คุณให้คุณค่ากับสุนทรียะและความงามรอบตัว?', 'เวลามีคนบังคับให้คุณทำอะไร คุณรู้สึกดื้อเงียบ ๆ?', 'คุณกลัวการแตกแยก หรือกลัวการเป็นคนธรรมดา?', 'คุณชอบอยู่กับธรรมชาติและความสงบ?'] },
    'A-D-A': { mbti: 'INTJ / ISTJ', enneagram: '1w9, 6w5', group: 'A', label: 'ผู้ตรวจสอบระบบ', questions: ['คุณมีมาตรฐานสูงมากสำหรับตัวเองและผู้อื่น?', 'คุณรู้สึกว่ามี "สิ่งที่ถูกต้อง" เพียงหนึ่งเดียวในแต่ละสถานการณ์?', 'เวลาทำงาน คุณตรวจทานซ้ำหลายรอบก่อนส่ง?', 'คุณกลัวทำผิดศีลธรรม หรือกลัวถูกหักหลัง?', 'คุณเชื่อในระบบและกฎระเบียบ?'] },
    'A-D-B': { mbti: 'ISTJ', enneagram: '6w5, 1w9', group: 'A', label: 'ผู้รักษาความมั่นคง', questions: ['คุณยึดติดกับสิ่งที่เคยทำแล้วได้ผลในอดีต?', 'คุณรู้สึกกังวลเมื่อต้องเผชิญกับสิ่งใหม่ที่ไม่เคยทำ?', 'เวลามีคนเปลี่ยนแผนกะทันหัน คุณรู้สึกหงุดหงิด?', 'คุณต้องการความปลอดภัย หรือต้องการความถูกต้อง?', 'คุณเป็นคนที่พึ่งพาได้ในยามวิกฤต?'] },
    'A-D-C': { mbti: 'ISTJ / ISFJ', enneagram: '6w7, 9w1', group: 'A', label: 'เสาหลักเงียบ', questions: ['คุณรู้สึกว่าตัวเองเป็น "เสาหลัก" ให้ครอบครัวหรือทีม?', 'คุณชอบทำงานตามขั้นตอนที่ชัดเจน?', 'เวลามีปัญหา คุณปรึกษาคนที่ไว้ใจก่อนตัดสินใจ?', 'คุณกังวลเกี่ยวกับอนาคต หรือปล่อยให้มันเป็นไป?', 'คุณรู้สึกสบายใจเมื่อมีกิจวัตรประจำวันที่แน่นอน?'] },
    'B-A-A': { mbti: 'ENTJ', enneagram: '3w4, 8w7', group: 'B', label: 'จอมทัพ', questions: ['คุณรู้สึกว่าตัวเองเป็นผู้นำโดยธรรมชาติ?', 'คุณกลัวความล้มเหลวมากกว่าการถูกเกลียด?', 'เวลามีอุปสรรค คุณมองว่ามันคือความท้าทาย?', 'คุณต้องการประสบความสำเร็จ หรือต้องการควบคุม?', 'คุณสามารถตัดสินใจเด็ดขาดแม้ข้อมูลไม่ครบ?'] },
    'B-A-B': { mbti: 'ENTP', enneagram: '7w8, 8w7', group: 'B', label: 'นักโต้แย้ง', questions: ['คุณชอบโต้วาทีและถกเถียงเพื่อความสนุก?', 'คุณเบื่อง่ายและต้องการสิ่งเร้าใหม่ ๆ เสมอ?', 'เวลามีกฎ คุณชอบหาช่องโหว่หรือข้อยกเว้น?', 'คุณกลัวการถูกจำกัด หรือกลัวการถูกควบคุม?', 'คุณมีหลายโปรเจกต์ที่ค้างอยู่เพราะเริ่มใหม่ตลอด?'] },
    'B-A-C': { mbti: 'ENTP / ENFP', enneagram: '7w6, 6w7', group: 'B', label: 'นักสำรวจความเป็นไปได้', questions: ['คุณมองโลกในแง่ดีและเห็นความเป็นไปได้มากมาย?', 'คุณชอบสร้างเครือข่ายและรู้จักคนใหม่ ๆ?', 'เวลามีปัญหา คุณระดมสมองหาทางออกหลาย ๆ ทาง?', 'คุณวิ่งเข้าหาความสนุก หรือวิ่งหนีความกลัว?', 'คุณรู้สึกติดขัดเมื่อต้องทำอะไรซ้ำซาก?'] },
    'B-B-A': { mbti: 'ENFJ', enneagram: '2w3, 3w2', group: 'B', label: 'ผู้สร้างแรงบันดาลใจ', questions: ['คุณรู้สึกว่าการช่วยให้คนอื่นเติบโตคือภารกิจของคุณ?', 'คุณอ่านอารมณ์คนในห้องได้อย่างรวดเร็ว?', 'เวลามีคนไม่ชอบคุณ คุณพยายามอย่างมากให้เขาชอบ?', 'คุณต้องการเป็นที่รัก หรือต้องการเป็นที่ยอมรับ?', 'คุณมักจะเสียสละตัวเองเพื่อส่วนรวม?'] },
    'B-B-B': { mbti: 'ESFJ', enneagram: '2w1, 6w7', group: 'B', label: 'ผู้ดูแลสังคม', questions: ['คุณชอบจัดงานสังสรรค์และดูแลทุกคนให้มีความสุข?', 'คุณรู้สึกผูกพันกับประเพณีและครอบครัว?', 'เวลามีคนทะเลาะกัน คุณพยายามทำให้ทุกอย่างกลับมาดี?', 'คุณให้ความรักเพื่อได้รับความรัก หรือให้ความรักเพื่อความปลอดภัย?', 'คุณจำรายละเอียดเกี่ยวกับคนอื่นได้แม่น?'] },
    'B-B-C': { mbti: 'ESFJ / ENFJ', enneagram: '2w3, 9w8', group: 'B', label: 'กาวใจของกลุ่ม', questions: ['คุณปรับตัวให้เข้ากับกลุ่มได้ง่าย?', 'คุณรู้สึกว่าตัวเองเป็น "กาวใจ" ของกลุ่ม?', 'เวลามีความขัดแย้ง คุณรับบทเป็นผู้ไกล่เกลี่ย?', 'คุณเข้าหาคนอื่นเพื่อให้เขาชอบ หรือเพื่อรักษาความสงบ?', 'คุณรู้สึกเหนื่อยเมื่อต้องอยู่คนเดียวนาน ๆ?'] },
    'B-C-A': { mbti: 'ESTP', enneagram: '8w7, 7w8', group: 'B', label: 'นักเจรจา', questions: ['คุณชอบความตื่นเต้นและความท้าทายทางกายภาพ?', 'คุณเป็นนักเจรจาที่เก่งและรู้จักใช้โอกาส?', 'เวลามีกฎเกณฑ์ คุณรู้สึกว่ามันมีไว้เพื่อแหก?', 'คุณต้องการอำนาจ หรือต้องการอิสรภาพ?', 'คุณอยู่กับปัจจุบันขณะมากกว่ากังวลอนาคต?'] },
    'B-C-B': { mbti: 'ENTP / ESTP', enneagram: '7w8, 8w7', group: 'B', label: 'นักผจญภัยทางความคิด', questions: ['คุณชอบเสี่ยงและลองสิ่งใหม่ ๆ ที่ยังไม่เคยทำ?', 'คุณรู้สึกติดขัดเมื่อต้องอยู่ในระบบราชการ?', 'เวลามีคนบอกว่าทำไม่ได้ คุณยิ่งอยากทำ?', 'คุณสนุกกับการถกเถียงเชิงนามธรรม หรือการลงมือทำจริง?', 'คุณมีพลังงานเหลือเฟือและไม่ค่อยเหนื่อย?'] },
    'B-C-C': { mbti: 'ESFP', enneagram: '7w6, 2w3', group: 'B', label: 'นักแสดง', questions: ['คุณชอบเป็นจุดสนใจและทำให้คนอื่นหัวเราะ?', 'คุณใช้จ่ายเงินกับประสบการณ์มากกว่าสิ่งของ?', 'เวลามีปัญหา คุณพยายามมองด้านบวกและเดินหน้าต่อ?', 'คุณต้องการความสนุก หรือต้องการให้คนอื่นสนุกไปกับคุณ?', 'คุณรู้สึกว่าชีวิตคือการผจญภัย?'] },
    'B-D-A': { mbti: 'ENTJ / ESTJ', enneagram: '3w2, 8w9', group: 'B', label: 'ผู้บริหาร', questions: ['คุณมีเป้าหมายชัดเจนและทำทุกอย่างเพื่อไปให้ถึง?', 'คุณรู้สึกว่าคนอื่นทำงานช้ากว่าที่คุณคาดหวัง?', 'เวลาทำงานกลุ่ม คุณมักจะลงเอยด้วยการเป็นหัวหน้า?', 'คุณกลัวความล้มเหลว หรือกลัวการถูกควบคุม?', 'คุณเชื่อว่าผลลัพธ์สำคัญกว่าวิธีการ?'] },
    'B-D-B': { mbti: 'ESTJ', enneagram: '8w9, 3w2', group: 'B', label: 'ผู้คุมกฎ', questions: ['คุณยึดมั่นในกฎเกณฑ์และประเพณีที่พิสูจน์แล้วว่าได้ผล?', 'คุณรู้สึกหงุดหงิดเมื่อคนอื่นไม่ทำตามหน้าที่?', 'เวลามีปัญหา คุณจัดการอย่างตรงไปตรงมาและมีประสิทธิภาพ?', 'คุณต้องการความเคารพ หรือต้องการความสำเร็จ?', 'คุณเป็นที่พึ่งให้คนอื่นได้เสมอ?'] },
    'B-D-C': { mbti: 'ESTJ / ESFJ', enneagram: '3w4, 6w5', group: 'B', label: 'นักสร้างภาพลักษณ์', questions: ['คุณให้ความสำคัญกับสถานะทางสังคมและความสำเร็จ?', 'คุณทำงานหนักเพื่อให้ได้รับการยอมรับ?', 'เวลาล้มเหลว คุณรู้สึกอับอายมากกว่าเสียใจ?', 'คุณสร้างภาพลักษณ์เพื่อความสำเร็จ หรือเพื่อความปลอดภัย?', 'คุณรู้สึกว่าชีวิตคือการแข่งขัน?'] },
    'C-A-A': { mbti: 'INFJ', enneagram: '1w9, 5w4', group: 'C', label: 'ผู้ปกป้องอุดมการณ์', questions: ['คุณมีวิสัยทัศน์เกี่ยวกับอนาคตที่อยากให้เกิดขึ้น?', 'คุณรู้สึกว่าตัวเองแตกต่างจากคนอื่นอย่างอธิบายไม่ถูก?', 'เวลามีปัญหาสังคม คุณอยากแก้ไขที่ต้นเหตุ?', 'คุณต้องการให้โลกสมบูรณ์แบบ หรือต้องการเข้าใจโลก?', 'คุณใช้เวลาครุ่นคิดคนเดียวมากกว่าสังสรรค์?'] },
    'C-A-B': { mbti: 'INFP', enneagram: '4w5, 5w4', group: 'C', label: 'ผู้ค้นหาความหมาย', questions: ['คุณค้นหาความหมายและตัวตนที่แท้จริงของตัวเอง?', 'คุณรู้สึกว่าอารมณ์ของคุณลึกซึ้งและซับซ้อน?', 'เวลามีคนไม่เข้าใจคุณ คุณรู้สึกน้อยใจ?', 'คุณกลัวการไม่มีตัวตน หรือกลัวการไร้ความสามารถ?', 'คุณชอบศิลปะและสุนทรียะที่สะท้อนอารมณ์ภายใน?'] },
    'C-A-C': { mbti: 'INFP / INFJ', enneagram: '4w3, 1w2', group: 'C', label: 'นักฝันผู้สร้างแรงบันดาลใจ', questions: ['คุณอยากให้ผลงานของคุณมีความหมายและสร้างแรงบันดาลใจ?', 'คุณรู้สึกอิจฉาเมื่อเห็นคนอื่นประสบความสำเร็จในสิ่งที่คุณอยากทำ?', 'เวลามีคนวิจารณ์ผลงาน คุณรู้สึกเหมือนถูกวิจารณ์ตัวตน?', 'คุณต้องการแสดงตัวตน หรือต้องการปรับปรุงโลก?', 'คุณมีภาพในหัวว่าชีวิตที่ "ใช่" ควรเป็นแบบไหน?'] },
    'C-B-A': { mbti: 'ISFJ', enneagram: '6w5, 2w1', group: 'C', label: 'ผู้เฝ้าระวัง', questions: ['คุณรู้สึกปลอดภัยเมื่อมีระบบหรือคนที่ไว้ใจได้อยู่รอบตัว?', 'คุณมักจะคอยระวังภัยและเตรียมพร้อมสำหรับสิ่งที่อาจเกิดขึ้น?', 'เวลามีคนขอความช่วยเหลือ คุณไม่ปฏิเสธแม้จะลำบาก?', 'คุณช่วยคนอื่นเพราะต้องการความปลอดภัย หรือเพราะต้องการเป็นที่รัก?', 'คุณจดจำรายละเอียดเกี่ยวกับความผิดพลาดในอดีตได้ดี?'] },
    'C-B-B': { mbti: 'ISFJ / ESFJ', enneagram: '2w1, 9w1', group: 'C', label: 'ผู้ดูแลเงียบ', questions: ['คุณรู้สึกว่าชีวิตมีความหมายเมื่อได้ดูแลคนอื่น?', 'คุณชอบให้ของขวัญและทำเซอร์ไพรส์คนที่คุณรัก?', 'เวลามีปัญหากับคนอื่น คุณพยายามง้อก่อนแม้จะไม่ใช่ความผิดคุณ?', 'คุณให้เพื่อได้รับ หรือให้เพื่อรักษาความสงบ?', 'คุณรู้สึกผิดง่ายเมื่อคิดว่าตัวเองทำอะไรไม่ดีพอ?'] },
    'C-B-C': { mbti: 'ESFJ', enneagram: '9w8, 2w3', group: 'C', label: 'ทูตแห่งชุมชน', questions: ['คุณหลีกเลี่ยงความขัดแย้งแต่ก็สามารถยืนหยัดเมื่อจำเป็น?', 'คุณรู้สึกว่าตัวเองเป็นส่วนหนึ่งของชุมชนและมีความสุขกับมัน?', 'เวลามีคนมาขัดแย้ง คุณพยายามหาจุดประนีประนอม?', 'คุณต้องการความสงบ หรือต้องการการยอมรับ?', 'คุณใช้เวลากับครอบครัวและเพื่อนฝูงเป็นหลัก?'] },
    'C-C-A': { mbti: 'INFJ / ENFJ', enneagram: '6w5, 1w2', group: 'C', label: 'ที่ปรึกษาในวิกฤต', questions: ['คุณมองเห็นความเป็นไปได้ทั้งด้านดีและร้ายในทุกสถานการณ์?', 'คุณมีกลุ่มคนที่ไว้ใจได้เพียงไม่กี่คนแต่ผูกพันลึกซึ้ง?', 'เวลามีวิกฤต คุณเป็นคนที่คนอื่นมาปรึกษา?', 'คุณกลัวการถูกทอดทิ้ง หรือกลัวการทำผิด?', 'คุณวางแผนล่วงหน้าเพื่อป้องกันปัญหา?'] },
    'C-C-B': { mbti: 'INFP / ISFP', enneagram: '6w7, 9w1', group: 'C', label: 'ผู้ตามกระแส', questions: ['คุณชอบที่จะไปตามกระแสแต่ก็มีความกังวลอยู่ลึก ๆ?', 'คุณรู้สึกว่าตัวเองมีสองด้าน: ด้านที่ร่าเริงกับด้านที่วิตกกังวล?', 'เวลามีปัญหา คุณปรึกษาเพื่อนสนิทก่อนตัดสินใจ?', 'คุณวิ่งหาความปลอดภัย หรือวิ่งหนีความขัดแย้ง?', 'คุณให้คุณค่ากับความสัมพันธ์ที่จริงใจ?'] },
    'C-C-C': { mbti: 'ENFP / ESFP', enneagram: '7w6, 6w7', group: 'C', label: 'ผีเสื้อสังคม', questions: ['คุณตื่นเต้นกับประสบการณ์ใหม่ ๆ แต่ก็กังวลว่าอะไรจะเกิดขึ้น?', 'คุณมีเพื่อนหลากหลายกลุ่มและปรับตัวเข้ากับทุกกลุ่มได้?', 'เวลามีแผน คุณชอบเผื่อใจไว้เสมอ?', 'คุณวิ่งเข้าหาความสนุกเพื่อหนีความกลัว?', 'คุณรู้สึกว่าตัวเองเป็น "ผีเสื้อสังคม" ที่บางครั้งก็อยากหลบไปอยู่เงียบ ๆ?'] },
    'C-D-A': { mbti: 'ISTJ / ESTJ', enneagram: '1w2, 3w4', group: 'C', label: 'ผู้ตรวจสอบมาตรฐาน', questions: ['คุณมีมาตรฐานสูงและคาดหวังให้คนอื่นทำตาม?', 'คุณรู้สึกหงุดหงิดเมื่อเห็นคนทำงานไม่เป็นระบบ?', 'เวลาทำงาน คุณตรวจสอบทุกอย่างให้ถูกต้อง?', 'คุณต้องการความสมบูรณ์แบบ หรือต้องการผลลัพธ์ที่ดี?', 'คุณเชื่อว่าความสำเร็จมาจากวินัยและความขยัน?'] },
    'C-D-B': { mbti: 'ISTJ', enneagram: '6w5, 1w9', group: 'C', label: 'ผู้เตรียมพร้อม', questions: ['คุณระมัดระวังและไม่ไว้ใจอะไรง่าย ๆ?', 'คุณเตรียมพร้อมสำหรับสถานการณ์ฉุกเฉินเสมอ?', 'เวลามีคนเสนอไอเดียใหม่ คุณตั้งคำถามก่อนว่ามันปลอดภัยไหม?', 'คุณกลัวความผิดพลาด หรือกลัวความไม่แน่นอน?', 'คุณรู้สึกสบายใจเมื่อทุกอย่างเป็นไปตามแผน?'] },
    'C-D-C': { mbti: 'ESTJ / ENTJ', enneagram: '3w2, 8w9', group: 'C', label: 'ผู้ผลักดันทีม', questions: ['คุณทำงานหนักเพื่อให้ได้รับการยอมรับและความสำเร็จ?', 'คุณรู้สึกว่าตัวเองต้องเก่งที่สุดในสิ่งที่ทำ?', 'เวลาล้มเหลว คุณลุกขึ้นสู้ใหม่ทันที?', 'คุณต้องการคำชื่นชม หรือต้องการอำนาจ?', 'คุณเป็นคนที่ผลักดันทีมให้ไปถึงเป้าหมาย?'] },
    'D-A-A': { mbti: 'INTJ', enneagram: '5w6, 1w9', group: 'D', label: 'สถาปนิกกลยุทธ์', questions: ['คุณชอบวางแผนกลยุทธ์และมองเห็นภาพใหญ่?', 'คุณรู้สึกว่าอารมณ์เป็นอุปสรรคต่อการตัดสินใจ?', 'เวลาทำงาน คุณต้องการอิสระและไม่ชอบให้ใครมาจู้จี้?', 'คุณต้องการความรู้ หรือต้องการความถูกต้อง?', 'คุณเชื่อว่ามีวิธีที่ดีที่สุดเพียงหนึ่งเดียวสำหรับแต่ละปัญหา?'] },
    'D-A-B': { mbti: 'INTP', enneagram: '5w4, 5w6', group: 'D', label: 'นักตรรกะสันโดษ', questions: ['คุณสนุกกับการวิเคราะห์ระบบและหาจุดบกพร่อง?', 'คุณรู้สึกว่าตัวเองเป็น "คนนอก" ที่มองสังคมอย่างวิเคราะห์?', 'เวลามีไอเดียใหม่ คุณชอบค้นคว้าจนลึกซึ้ง?', 'คุณสนใจปรัชญา/ศิลปะ หรือวิทยาศาสตร์/เทคโนโลยี?', 'คุณมักจะลังเลที่จะลงมือทำเพราะต้องการข้อมูลเพิ่ม?'] },
    'D-A-C': { mbti: 'INTJ / ENTJ', enneagram: '3w4, 8w7', group: 'D', label: 'นักกลยุทธ์มุ่งเป้าหมาย', questions: ['คุณมีวิสัยทัศน์และต้องการให้มันเกิดขึ้นจริง?', 'คุณรู้สึกว่าคนอื่นมักจะทำงานไม่ละเอียดพอ?', 'เวลามีอุปสรรค คุณหาทางลัดหรือทางเลือกใหม่?', 'คุณต้องการความสำเร็จส่วนตัว หรือต้องการควบคุมสถานการณ์?', 'คุณไม่กลัวที่จะตัดสินใจยาก ๆ?'] },
    'D-B-A': { mbti: 'INFJ / ENFJ', enneagram: '1w2, 2w1', group: 'D', label: 'นักปฏิรูปอุดมการณ์', questions: ['คุณต้องการทำให้โลกดีขึ้นผ่านการช่วยเหลือผู้อื่น?', 'คุณรู้สึกว่าตัวเองมีหน้าที่ต้องแก้ไขความไม่ถูกต้อง?', 'เวลามีคนทุกข์ คุณรับรู้และอยากช่วยเหลือ?', 'คุณทำเพราะมันถูกต้อง หรือทำเพราะคุณรัก?', 'คุณมีหลักการที่ยึดมั่นและไม่ค่อยประนีประนอม?'] },
    'D-B-B': { mbti: 'ISFJ', enneagram: '6w5, 1w9', group: 'D', label: 'ผู้พิทักษ์หน้าที่', questions: ['คุณทำงานอย่างขยันขันแข็งเพื่อความมั่นคง?', 'คุณรู้สึกผูกพันกับหน้าที่และความรับผิดชอบ?', 'เวลามีปัญหา คุณพึ่งพาระบบและขั้นตอนที่พิสูจน์แล้ว?', 'คุณกลัวความไม่มั่นคง หรือกลัวทำผิดหน้าที่?', 'คุณเป็นที่พึ่งให้ครอบครัวและคนรอบข้าง?'] },
    'D-B-C': { mbti: 'ENFJ / ESFJ', enneagram: '2w3, 3w2', group: 'D', label: 'ผู้นำทีมผู้อุปถัมภ์', questions: ['คุณรู้สึกมีคุณค่าเมื่อได้ช่วยให้คนอื่นประสบความสำเร็จ?', 'คุณอ่านความต้องการของคนอื่นได้ก่อนที่พวกเขาจะเอ่ยปาก?', 'เวลามีโครงการ คุณชอบรวมทีมและสร้างแรงบันดาลใจ?', 'คุณต้องการให้คนอื่นรักคุณ หรือชื่นชมคุณ?', 'คุณรู้สึกหมดไฟเมื่อไม่ได้ดูแลตัวเองบ้าง?'] },
    'D-C-A': { mbti: 'ISTP / ESTP', enneagram: '8w9, 5w6', group: 'D', label: 'นักปฏิบัติการอิสระ', questions: ['คุณชอบแก้ปัญหาเฉพาะหน้าด้วยการลงมือทำ?', 'คุณรู้สึกอึดอัดเมื่อมีคนมาบอกว่าต้องทำอะไร?', 'เวลามีกฎที่ไม่สมเหตุสมผล คุณหาทางเลี่ยง?', 'คุณลงมือจัดการทันที หรือวิเคราะห์ก่อนลงมือ?', 'คุณพึ่งพาตัวเองได้ในทุกสถานการณ์?'] },
    'D-C-B': { mbti: 'ISTP', enneagram: '5w6, 9w8', group: 'D', label: 'ช่างเทคนิคเงียบ', questions: ['คุณชอบทำงานคนเดียวและตามจังหวะของตัวเอง?', 'คุณรู้สึกว่าคำพูดไม่จำเป็นเท่าการกระทำ?', 'เวลามีปัญหาเชิงเทคนิค คุณสนุกกับการซ่อมแซม?', 'คุณต้องการความเงียบเพื่อคิด หรือต้องการความสงบเพื่ออยู่?', 'คุณไม่ค่อยแสดงอารมณ์แต่ภายในรู้สึกมาก?'] },
    'D-C-C': { mbti: 'ESTP / ESFP', enneagram: '7w8, 8w7', group: 'D', label: 'นักผจญภัยตัวจริง', questions: ['คุณชอบความตื่นเต้นและพร้อมรับความเสี่ยง?', 'คุณรู้สึกว่าชีวิตสั้นเกินกว่าจะมานั่งกังวล?', 'เวลามีโอกาส คุณคว้ามันทันทีโดยไม่ลังเล?', 'คุณต้องการสนุก หรือต้องการชนะ?', 'คุณเป็นชีวิตของปาร์ตี้และชอบทำให้คนอื่นสนุก?'] },
    'D-D-A': { mbti: 'ENTJ / ESTJ', enneagram: '8w7, 3w2', group: 'D', label: 'ผู้นำเด็ดขาด', questions: ['คุณเป็นผู้นำที่เด็ดขาดและไม่กลัวความขัดแย้ง?', 'คุณคาดหวังให้ทุกคนทำตามมาตรฐานของคุณ?', 'เวลามีคนมาท้าทายอำนาจ คุณมองว่ามันคือการทดสอบ?', 'คุณต้องการควบคุม หรือต้องการชนะ?', 'คุณเชื่อว่าความสำเร็จต้องแลกมาด้วยความพยายามหนัก?'] },
    'D-D-B': { mbti: 'ESTJ', enneagram: '8w9, 1w9', group: 'D', label: 'ผู้คุมโครงสร้าง', questions: ['คุณยึดมั่นในโครงสร้างและลำดับชั้น?', 'คุณรู้สึกว่าคนอื่นควรเคารพกฎกติกา?', 'เวลามีความวุ่นวาย คุณคือคนที่เรียกสติทุกคน?', 'คุณต้องการความเคารพ หรือต้องการความเป็นระเบียบ?', 'คุณเป็นเสาหลักที่คนอื่นพึ่งพาได้ในยามยาก?'] },
    'D-D-C': { mbti: 'ENTJ / ENTP', enneagram: '3w4, 8w7', group: 'D', label: 'นักแข่งขันเชิงกลยุทธ์', questions: ['คุณมีเป้าหมายใหญ่และไม่หยุดจนกว่าจะถึง?', 'คุณรู้สึกว่าตัวเองเก่งกว่าคนส่วนใหญ่ในห้อง?', 'เวลามีอุปสรรค คุณมองว่ามันคือเกมที่ต้องชนะ?', 'คุณกลัวความล้มเหลว หรือกลัวการถูกควบคุม?', 'คุณปรับกลยุทธ์ได้รวดเร็วเมื่อสถานการณ์เปลี่ยน?'] }
  };

  const ADAPTIVE_PROBES = {
    'INTJ vs INTP': 'เมื่อคุณทำงาน คุณรู้สึกสบายใจกว่าถ้ามีแผนชัดเจน หรือพร้อมปรับเปลี่ยนตามข้อมูลใหม่?',
    'INFJ vs INFP': 'คุณรู้สึกว่าตัวเองมี "ภารกิจ" ที่ต้องทำให้สำเร็จ หรือกำลัง "ค้นหา" ตัวตนที่แท้จริง?',
    'Type 4 vs Type 5': 'คุณกลัวการไร้ความหมาย หรือกลัวการไร้ความสามารถมากกว่ากัน?',
    'Type 6 vs Type 9': 'เวลามีปัญหา คุณมักจะกังวลและคิดถึงสถานการณ์เลวร้าย หรือพยายามทำใจให้สงบและปล่อยวาง?',
    'Type 3 vs Type 8': 'คุณต้องการให้คนอื่นยอมรับในความสำเร็จ หรือต้องการให้คนอื่นทำตามที่คุณบอก?',
    'Type 1 vs Type 6': 'คุณกลัวทำสิ่งที่ผิดศีลธรรม หรือกลัวถูกหักหลังและไม่ปลอดภัย?'
  };

  const MBTI_DESCRIPTIONS = {
    INTJ: { name: 'INTJ — สถาปนิก (The Architect)', desc: 'คุณเป็นนักวางแผนเชิงกลยุทธ์ มองเห็นภาพใหญ่และออกแบบระบบที่ซับซ้อนได้อย่างยอดเยี่ยม คุณมีมาตรฐานสูง ทำงานด้วยเหตุผลและไม่ชอบให้ใครมาควบคุม คุณเชื่อมั่นในวิสัยทัศน์ของตัวเองและมุ่งมั่นที่จะทำให้มันเป็นจริง', color: '#4d44e3' },
    INTP: { name: 'INTP — นักคิด (The Logician)', desc: 'คุณเป็นนักวิเคราะห์โดยธรรมชาติ สนใจระบบ กลไก และทฤษฎี คุณชอบสำรวจไอเดียใหม่ ๆ และมักจะลังเลที่จะลงมือทำเพราะต้องการข้อมูลเพิ่ม คุณรู้สึกสบายใจในโลกของความคิดมากกว่าโลกของอารมณ์', color: '#6366f1' },
    INFJ: { name: 'INFJ — ผู้แนะนำ (The Advocate)', desc: 'คุณมีวิสัยทัศน์เกี่ยวกับอนาคตที่อยากให้เกิดขึ้น คุณอ่านอารมณ์คนอื่นได้แม่นยำ และรู้สึกว่ามีหน้าที่ต้องแก้ไขความไม่ถูกต้อง คุณมีโลกภายในที่ลึกซึ้งและมักจะรู้สึกแตกต่างจากคนอื่น', color: '#8b5cf6' },
    INFP: { name: 'INFP — คนกลาง (The Mediator)', desc: 'คุณค้นหาความหมายและตัวตนที่แท้จริง อารมณ์ของคุณลึกซึ้งและซับซ้อน คุณต้องการแสดงออกอย่างมีความหมายและสร้างแรงบันดาลใจ คุณรู้สึกน้อยใจเมื่อคนอื่นไม่เข้าใจคุณ', color: '#a78bfa' },
    ISTJ: { name: 'ISTJ — ผู้ตรวจสอบ (The Logistician)', desc: 'คุณเป็นคนที่พึ่งพาได้ ยึดติดกับสิ่งที่พิสูจน์แล้วว่าได้ผล คุณเตรียมพร้อมเสมอและรู้สึกสบายใจเมื่อทุกอย่างเป็นไปตามแผน คุณเป็นเสาหลักที่คนอื่นพึ่งพาได้ในยามวิกฤต', color: '#0ea5e9' },
    ISFJ: { name: 'ISFJ — ผู้พิทักษ์ (The Defender)', desc: 'คุณทำงานเบื้องหลังอย่างขยันขันแข็ง ดูแลคนอื่นโดยไม่หวังผลตอบแทน คุณจำรายละเอียดเกี่ยวกับคนอื่นได้แม่น และรู้สึกปลอดภัยเมื่อมีระบบหรือคนที่ไว้ใจได้อยู่รอบตัว', color: '#10b981' },
    ISTP: { name: 'ISTP — ช่างฝีมือ (The Virtuoso)', desc: 'คุณชอบลงมือทำมากกว่าอ่านคู่มือ แก้ปัญหาเฉพาะหน้าได้ยอดเยี่ยม คุณรู้สึกอึดอัดกับกฎเกณฑ์ที่เข้มงวด และพึ่งพาตัวเองได้ในทุกสถานการณ์', color: '#14b8a6' },
    ISFP: { name: 'ISFP — นักผจญภัย (The Adventurer)', desc: 'คุณแสดงอารมณ์ผ่านการกระทำมากกว่าคำพูด ให้ความสำคัญกับสุนทรียะและความงาม คุณชอบอยู่กับธรรมชาติและความสงบ และมีเอกลักษณ์ที่ชัดเจน', color: '#2dd4bf' },
    ENTJ: { name: 'ENTJ — ผู้บัญชาการ (The Commander)', desc: 'คุณเป็นผู้นำโดยธรรมชาติ กลัวความล้มเหลวมากกว่าการถูกเกลียด คุณมีเป้าหมายชัดเจนและทำทุกอย่างเพื่อไปให้ถึง คุณเชื่อว่าผลลัพธ์สำคัญกว่าวิธีการ', color: '#f59e0b' },
    ENTP: { name: 'ENTP — นักโต้แย้ง (The Debater)', desc: 'คุณชอบโต้วาที เบื่อง่าย และชอบหาช่องโหว่ของกฎ คุณมีหลายโปรเจกต์ที่ค้างอยู่เพราะเริ่มใหม่ตลอด คุณมองโลกในแง่ดีและเห็นความเป็นไปได้มากมาย', color: '#f97316' },
    ENFJ: { name: 'ENFJ — ตัวเอก (The Protagonist)', desc: 'คุณรู้สึกว่าการช่วยให้คนอื่นเติบโตคือภารกิจ คุณอ่านอารมณ์คนในห้องได้อย่างรวดเร็ว คุณมักจะเสียสละตัวเองเพื่อส่วนรวมและเป็นคนที่คนอื่นมาปรึกษา', color: '#ef4444' },
    ENFP: { name: 'ENFP — ผู้รณรงค์ (The Campaigner)', desc: 'คุณตื่นเต้นกับประสบการณ์ใหม่ ๆ มีเพื่อนหลากหลายกลุ่ม คุณรู้สึกว่าตัวเองเป็น "ผีเสื้อสังคม" ที่บางครั้งก็อยากหลบไปอยู่เงียบ ๆ คุณปรับตัวเข้ากับทุกกลุ่มได้', color: '#f43f5e' },
    ESTJ: { name: 'ESTJ — ผู้บริหาร (The Executive)', desc: 'คุณยึดมั่นในกฎเกณฑ์และประเพณีที่พิสูจน์แล้วว่าได้ผล คุณจัดการปัญหาอย่างตรงไปตรงมาและมีประสิทธิภาพ คุณเป็นเสาหลักที่คนอื่นพึ่งพาได้', color: '#eab308' },
    ESFJ: { name: 'ESFJ — กงสุล (The Consul)', desc: 'คุณชอบจัดงานสังสรรค์และดูแลทุกคนให้มีความสุข คุณรู้สึกผูกพันกับประเพณีและครอบครัว คุณเป็น "กาวใจ" ของกลุ่มและหลีกเลี่ยงความขัดแย้ง', color: '#22c55e' },
    ESTP: { name: 'ESTP — ผู้ประกอบการ (The Entrepreneur)', desc: 'คุณชอบความตื่นเต้นและความท้าทาย คุณเป็นนักเจรจาที่เก่งและรู้จักใช้โอกาส คุณอยู่กับปัจจุบันขณะมากกว่ากังวลอนาคต', color: '#84cc16' },
    ESFP: { name: 'ESFP — ผู้บันเทิง (The Entertainer)', desc: 'คุณชอบเป็นจุดสนใจและทำให้คนอื่นหัวเราะ คุณใช้จ่ายเงินกับประสบการณ์มากกว่าสิ่งของ คุณรู้สึกว่าชีวิตคือการผจญภัย', color: '#4ade80' }
  };

  const ENNEAGRAM_DESCRIPTIONS = {
    '1': 'Type 1 — นักปฏิรูป: มีหลักการ มีมาตรฐานสูง กลัวทำผิด มีแรงขับที่จะทำให้ทุกอย่างสมบูรณ์แบบ',
    '2': 'Type 2 — ผู้ให้: อบอุ่น ห่วงใย เอื้อเฟื้อ กลัวไม่มีใครรัก ต้องการเป็นที่รัก',
    '3': 'Type 3 — ผู้ประสบความสำเร็จ: ปรับตัวได้ มุ่งเน้นเป้าหมาย กลัวความล้มเหลว ต้องการการยอมรับ',
    '4': 'Type 4 — ผู้สร้างเอกลักษณ์: แสดงออก อ่อนไหว ลึกซึ้ง กลัวการไร้ความหมาย ต้องการเป็นตัวของตัวเอง',
    '5': 'Type 5 — ผู้ตรวจสอบ: ฉลาด ชอบวิเคราะห์ ถอนตัว กลัวการไร้ความสามารถ ต้องการความรู้',
    '6': 'Type 6 — ผู้ภักดี: มุ่งมั่น รับผิดชอบ กลัวความไม่มั่นคง ต้องการความปลอดภัย',
    '7': 'Type 7 — ผู้กระตือรือร้น: Spontaneous มีความสุข กลัวความเจ็บปวด ต้องการความสนุก',
    '8': 'Type 8 — ผู้ท้าทาย: มั่นใจ เด็ดขาด กลัวถูกควบคุม ต้องการอำนาจ',
    '9': 'Type 9 — ผู้สร้างสันติ: รับง่าย สร้างสรรค์ กลัวความขัดแย้ง ต้องการความสงบ'
  };

  const GROUP_LABELS = {
    A: '🟫 กลุ่ม A: Introverted — ถอยออก วิเคราะห์',
    B: '🟩 กลุ่ม B: Extraverted — เข้าไป สร้างสัมพันธ์',
    C: '🟦 กลุ่ม C: Adaptive — ปรับตัว ผสาน',
    D: '🟨 กลุ่ม D: Task-Oriented — มุ่งงาน แก้ปัญหา'
  };

  // ═══════════════════════════════════════════════════
  // STATE
  // ═══════════════════════════════════════════════════
  let phase = $state('intro');
  let initialAnswers = $state([]);
  let currentInitialIdx = $state(0);
  let pathwayQuestions = $state([]);
  let pathwayAnswers = $state([]);
  let currentQuestionIdx = $state(0);
  let result = $state(null);
  let probeAnswerHover1 = $state(false);
  let probeAnswerHover2 = $state(false);

  // ═══════════════════════════════════════════════════
  // FUNCTIONS
  // ═══════════════════════════════════════════════════
  function startQuiz() {
    phase = 'initial';
    currentInitialIdx = 0;
    initialAnswers = [];
  }

  function answerInitial(code) {
    initialAnswers.push(code);
    if (currentInitialIdx < 2) {
      currentInitialIdx++;
    } else {
      const key = initialAnswers.join('-');
      const pathway = PATHWAYS[key];
      if (pathway) {
        pathwayQuestions = pathway.questions;
        pathwayAnswers = [];
        currentQuestionIdx = 0;
        phase = 'pathway';
      }
    }
  }

  function answerPathway(value) {
    pathwayAnswers.push(value);
    if (currentQuestionIdx < pathwayQuestions.length - 1) {
      currentQuestionIdx++;
    } else {
      calculateResult();
    }
  }

  function getMBTI(type) {
    return MBTI_DESCRIPTIONS[type] || { name: type, desc: '', color: '#666' };
  }

  function getEnneaDesc(num) {
    return ENNEAGRAM_DESCRIPTIONS[num] || '';
  }

  function findPathwayLabel(mbtiStr) {
    for (const key in PATHWAYS) {
      if (PATHWAYS[key].mbti.includes(mbtiStr)) {
        return PATHWAYS[key].label;
      }
    }
    return '';
  }

  function calculateResult() {
    const key = initialAnswers.join('-');
    const pathway = PATHWAYS[key];
    if (!pathway) return;

    const mbtiOptions = pathway.mbti.split(' / ');
    const mainMBTI = mbtiOptions[0];
    const ennOptions = pathway.enneagram.split(', ');
    const mainEnn = ennOptions[0];
    const needsProbe = pathway.mbti.includes('/') || pathway.enneagram.includes(',');

    result = {
      pathway: key,
      group: pathway.group,
      groupLabel: GROUP_LABELS[pathway.group] || '',
      mbti: mainMBTI,
      mbtiFull: getMBTI(mainMBTI),
      enneagram: mainEnn,
      enneagramNum: mainEnn.charAt(0),
      label: pathway.label,
      needsProbe: needsProbe,
      alternativeMBTI: mbtiOptions.length > 1 ? mbtiOptions[1] : null,
      alternativeEnn: ennOptions.length > 1 ? ennOptions[1] : null
    };

    phase = needsProbe ? 'probe' : 'result';
  }

  function answerProbe(isFirst) {
    if (!isFirst) {
      result.mbti = result.alternativeMBTI || result.mbti;
      result.mbtiFull = getMBTI(result.mbti);
      result.enneagram = result.alternativeEnn || result.enneagram;
      result.enneagramNum = result.enneagram.charAt(0);
    }
    phase = 'result';
  }

  function resetQuiz() {
    phase = 'intro';
    initialAnswers = [];
    pathwayQuestions = [];
    pathwayAnswers = [];
    currentQuestionIdx = 0;
    currentInitialIdx = 0;
    result = null;
    probeAnswerHover1 = false;
    probeAnswerHover2 = false;
  }

  // Derived
  let altMBTI = $derived(result && result.alternativeMBTI ? getMBTI(result.alternativeMBTI) : null);
  let altLabel = $derived(result && result.alternativeMBTI ? findPathwayLabel(result.alternativeMBTI) : '');

  function getProbeText() {
    if (!result) return 'คุณรู้สึกแบบไหนตรงกับคุณมากกว่ากัน?';
    if (result.alternativeMBTI) {
      const k1 = result.mbti + ' vs ' + result.alternativeMBTI;
      const k2 = result.alternativeMBTI + ' vs ' + result.mbti;
      if (ADAPTIVE_PROBES[k1]) return ADAPTIVE_PROBES[k1];
      if (ADAPTIVE_PROBES[k2]) return ADAPTIVE_PROBES[k2];
    }
    if (!result.alternativeMBTI && result.alternativeEnn) {
      const n1 = result.enneagramNum;
      const n2 = result.alternativeEnn.charAt(0);
      if (ADAPTIVE_PROBES['Type ' + n1 + ' vs Type ' + n2]) return ADAPTIVE_PROBES['Type ' + n1 + ' vs Type ' + n2];
      if (ADAPTIVE_PROBES['Type ' + n2 + ' vs Type ' + n1]) return ADAPTIVE_PROBES['Type ' + n2 + ' vs Type ' + n1];
    }
    return 'คุณรู้สึกแบบไหนตรงกับคุณมากกว่ากัน?';
  }
</script>

<svelte:head>
  <title>Psychology — MBTI & Enneagram Assessment</title>
  <meta name="description" content="Discover your psychological blueprint through adaptive typing." />
</svelte:head>

<div class="max-w-3xl mx-auto px-6 py-12">

  <!-- Header -->
  <div class="mb-12">
    <h1 class="heading-display mb-4">
      <span style="color: var(--ethereal-primary)">Psychology</span> Assessment
    </h1>
    <p class="body-zen text-lg">ค้นพบ MBTI และ Enneagram ของคุณผ่านระบบวิเคราะห์แบบ Adaptive 48 เส้นทาง</p>
  </div>

  <!-- ═══ INTRO ═══ -->
  {#if phase === 'intro'}
    <div class="card-obsidian p-10 text-center">
      <div class="text-5xl mb-6">🧠</div>
      <h2 class="heading-precise mb-4">ทดสอบบุคลิกภาพ MBTI + Enneagram</h2>
      <p class="body-zen mb-8 max-w-xl mx-auto">
        ระบบจะถามคุณ 3 คำถามแรกเพื่อหาเส้นทาง แล้วตามด้วยคำถามเฉพาะทางอีก 5 ข้อ
        รวม 8 ข้อ เพื่อค้นหาประเภทจิตวิทยาของคุณ
      </p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-sm">
        <div class="p-4 rounded-xl" style="background: rgba(120,53,15,0.1); border: 1px solid rgba(120,53,15,0.2);">
          <div class="font-bold" style="color: #78350f">🟫 กลุ่ม A</div>
          <div class="body-zen text-xs">Introverted</div>
        </div>
        <div class="p-4 rounded-xl" style="background: rgba(22,101,52,0.1); border: 1px solid rgba(22,101,52,0.2);">
          <div class="font-bold" style="color: #166534">🟩 กลุ่ม B</div>
          <div class="body-zen text-xs">Extraverted</div>
        </div>
        <div class="p-4 rounded-xl" style="background: rgba(30,58,95,0.1); border: 1px solid rgba(30,58,95,0.2);">
          <div class="font-bold" style="color: #1e3a5f">🟦 กลุ่ม C</div>
          <div class="body-zen text-xs">Adaptive</div>
        </div>
        <div class="p-4 rounded-xl" style="background: rgba(113,63,18,0.1); border: 1px solid rgba(113,63,18,0.2);">
          <div class="font-bold" style="color: #854d0e">🟨 กลุ่ม D</div>
          <div class="body-zen text-xs">Task-Oriented</div>
        </div>
      </div>

      <button class="btn-primary" onclick={startQuiz}>
        เริ่มทำแบบทดสอบ →
      </button>
    </div>
  {/if}

  <!-- ═══ INITIAL 3 SCREENING ═══ -->
  {#if phase === 'initial'}
    <div class="card-obsidian p-8">
      <div class="flex items-center gap-2 mb-6">
        {#each [0, 1, 2] as i}
          <div class="flex-1 h-1.5 rounded-full transition-all" style="background: {i <= currentInitialIdx ? 'var(--ethereal-primary)' : '#e5e7eb'}"></div>
        {/each}
      </div>
      <div class="body-zen text-sm mb-6">ข้อ {currentInitialIdx + 1} / 3 — คัดกรองเส้นทาง</div>

      <h2 class="heading-precise mb-2">{INITIAL_QUESTIONS[currentInitialIdx].title}</h2>
      <p class="body-zen mb-6">{INITIAL_QUESTIONS[currentInitialIdx].description}</p>

      <div class="space-y-3">
        {#each INITIAL_QUESTIONS[currentInitialIdx].options as opt}
          <button
            class="w-full text-left p-4 rounded-xl border-2 border-[#e5e7eb] hover:border-[#4d44e3] hover:bg-[#4d44e3]/5 transition-all font-medium"
            onclick={() => answerInitial(opt.code)}
          >
            <span class="inline-block w-8 h-8 rounded-full font-bold text-center leading-8 mr-3 text-sm bg-[#4d44e3]/10" style="color: var(--ethereal-primary);">{opt.code}</span>
            {opt.text}
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <!-- ═══ PATHWAY 5 QUESTIONS ═══ -->
  {#if phase === 'pathway'}
    <div class="card-obsidian p-8">
      <div class="flex items-center gap-2 mb-6">
        {#each [0, 1, 2, 3, 4] as i}
          <div class="flex-1 h-1.5 rounded-full transition-all" style="background: {i <= currentQuestionIdx ? 'var(--ethereal-primary)' : '#e5e7eb'}"></div>
        {/each}
      </div>
      <div class="body-zen text-sm mb-2">ข้อ {currentQuestionIdx + 4} / 8 — คำถามเฉพาะทาง</div>
      <div class="text-sm mb-6" style="color: var(--ethereal-primary);">เส้นทาง: {initialAnswers.join('-')} → {PATHWAYS[initialAnswers.join('-')]?.mbti || ''}</div>

      <h2 class="heading-precise mb-6">คำถามที่ {currentQuestionIdx + 4}: {pathwayQuestions[currentQuestionIdx]}</h2>

      <div class="space-y-3">
        {#each [
          { val: 'yes', icon: '✓', text: 'ใช่ / เห็นด้วยมาก' },
          { val: 'no', icon: '✗', text: 'ไม่ใช่ / ไม่เห็นด้วย' },
          { val: 'maybe', icon: '◐', text: 'ก้ำกึ่ง / ขึ้นอยู่กับสถานการณ์' }
        ] as opt}
          <button
            class="w-full text-left p-4 rounded-xl border-2 border-[#e5e7eb] hover:border-[#4d44e3] hover:bg-[#4d44e3]/5 transition-all font-medium"
            onclick={() => answerPathway(opt.val)}
          >
            <span class="inline-block w-8 h-8 rounded-full font-bold text-center leading-8 mr-3 text-sm bg-[#4d44e3]/10" style="color: var(--ethereal-primary);">{opt.icon}</span>
            {opt.text}
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <!-- ═══ PROBE (close-call tiebreaker) ═══ -->
  {#if phase === 'probe' && result}
    <div class="card-obsidian p-8" style="border-left: 4px solid #8b5cf6;">
      <div class="text-sm mb-6 font-bold" style="color: #8b5cf6;">⚡ ผลใกล้เคียง — ต้องการคำถามเพิ่มเติม</div>
      <h2 class="heading-precise mb-6">ผลของคุณก้ำกึ่งระหว่างสองประเภท</h2>

      <!-- TYPE 1 -->
      <div class="p-6 rounded-xl mb-4" style="border: 2px solid {result.mbtiFull.color}40; background: {result.mbtiFull.color}08;">
        <div class="text-lg font-bold mb-1" style="color: {result.mbtiFull.color}">แบบที่ 1: {result.mbtiFull.name}</div>
        <div class="text-sm mb-2 body-zen">🏷️ {result.label}</div>
        <p class="body-zen">{result.mbtiFull.desc}</p>
        {#if !result.alternativeMBTI && result.alternativeEnn}
          <div class="mt-3 p-3 rounded-lg" style="background: rgba(77,68,227,0.05);">
            <p class="text-sm font-bold" style="color: var(--ethereal-text);">🔢 Enneagram: Type {result.enneagram}</p>
            <p class="text-sm body-zen mt-1">{getEnneaDesc(result.enneagramNum)}</p>
          </div>
        {:else}
          <div class="mt-3 text-sm body-zen">Enneagram: Type {result.enneagram}</div>
        {/if}
      </div>

      <div class="text-center text-sm font-bold my-4" style="color: #71717a;">— หรือ —</div>

      <!-- TYPE 2 -->
      {#if altMBTI}
        <div class="p-6 rounded-xl mb-6" style="border: 2px solid {altMBTI.color}40; background: {altMBTI.color}08;">
          <div class="text-lg font-bold mb-1" style="color: {altMBTI.color}">แบบที่ 2: {altMBTI.name}</div>
          <div class="text-sm mb-2 body-zen">🏷️ {altLabel}</div>
          <p class="body-zen">{altMBTI.desc}</p>
          {#if result.alternativeEnn}
            <div class="mt-3 p-3 rounded-lg" style="background: rgba(77,68,227,0.05);">
              <p class="text-sm font-bold" style="color: var(--ethereal-text);">🔢 Enneagram: Type {result.alternativeEnn}</p>
              <p class="text-sm body-zen mt-1">{getEnneaDesc(result.alternativeEnn.charAt(0))}</p>
            </div>
          {/if}
        </div>
      {:else if result.alternativeEnn}
        <div class="p-6 rounded-xl mb-6" style="border: 2px solid {result.mbtiFull.color}40; background: {result.mbtiFull.color}08;">
          <div class="text-lg font-bold mb-1" style="color: {result.mbtiFull.color}">แบบที่ 2: {result.mbtiFull.name}</div>
          <div class="text-sm mb-2 body-zen">🏷️ {result.label}</div>
          <p class="body-zen">{result.mbtiFull.desc}</p>
          <div class="mt-3 p-3 rounded-lg" style="background: rgba(77,68,227,0.05);">
            <p class="text-sm font-bold" style="color: var(--ethereal-text);">🔢 Enneagram: Type {result.alternativeEnn}</p>
            <p class="text-sm body-zen mt-1">{getEnneaDesc(result.alternativeEnn.charAt(0))}</p>
          </div>
        </div>
      {/if}

      <!-- Tiebreaker -->
      {#if altMBTI || result.alternativeEnn}
        <div class="mt-6 p-6 rounded-xl" style="background: rgba(139,92,246,0.05); border: 1px solid rgba(139,92,246,0.2);">
          <p class="text-sm mb-2 font-bold" style="color: #8b5cf6;">🎯 คำถามตัดสิน:</p>
          <p class="text-lg font-medium mb-6 italic" style="color: var(--ethereal-text);">"{getProbeText()}"</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              class="p-4 rounded-xl border-2 transition-all font-medium text-center"
              style="border-color: {probeAnswerHover1 ? result.mbtiFull.color : result.mbtiFull.color + '40'};"
              onmouseenter={() => probeAnswerHover1 = true}
              onmouseleave={() => probeAnswerHover1 = false}
              onclick={() => answerProbe(true)}
            >
              <div class="font-bold" style="color: {result.mbtiFull.color};">{result.mbti} / Type {result.enneagram}</div>
              <div class="text-xs body-zen mt-1">{result.mbtiFull.name.split('—')[0].trim()}</div>
            </button>
            {#if altMBTI}
              <button
                class="p-4 rounded-xl border-2 transition-all font-medium text-center"
                style="border-color: {probeAnswerHover2 ? altMBTI.color : altMBTI.color + '40'};"
                onmouseenter={() => probeAnswerHover2 = true}
                onmouseleave={() => probeAnswerHover2 = false}
                onclick={() => answerProbe(false)}
              >
                <div class="font-bold" style="color: {altMBTI.color};">{result.alternativeMBTI} / Type {result.alternativeEnn}</div>
                <div class="text-xs body-zen mt-1">{altMBTI.name.split('—')[0].trim()}</div>
              </button>
            {:else if result.alternativeEnn}
              <button
                class="p-4 rounded-xl border-2 transition-all font-medium text-center"
                style="border-color: {probeAnswerHover2 ? result.mbtiFull.color : result.mbtiFull.color + '40'};"
                onmouseenter={() => probeAnswerHover2 = true}
                onmouseleave={() => probeAnswerHover2 = false}
                onclick={() => answerProbe(false)}
              >
                <div class="font-bold" style="color: {result.mbtiFull.color};">{result.mbti} / Type {result.alternativeEnn}</div>
                <div class="text-xs body-zen mt-1">Enneagram แบบที่สอง</div>
              </button>
            {/if}
          </div>
        </div>
      {/if}
    </div>
  {/if}

  <!-- ═══ RESULT ═══ -->
  {#if phase === 'result' && result}
    <div class="card-obsidian p-8 mb-6" style="border-left: 4px solid {result.mbtiFull.color};">
      <div class="text-sm mb-2 font-bold" style="color: {result.mbtiFull.color};">{result.groupLabel}</div>
      <h2 class="text-3xl font-bold mb-1" style="color: var(--ethereal-text);">{result.mbtiFull.name}</h2>
      <div class="text-lg body-zen mb-4">🏷️ {result.label}</div>
      <p class="body-zen">{result.mbtiFull.desc}</p>
    </div>

    <div class="card-obsidian p-8 mb-6" style="border-left: 4px solid var(--ethereal-primary);">
      <h3 class="heading-precise mb-3">🔢 Enneagram: Type {result.enneagramNum}</h3>
      <p class="body-zen">{getEnneaDesc(result.enneagramNum)}</p>
      <div class="mt-3 text-sm body-zen">Wing: {result.enneagram}</div>
    </div>

    <div class="card-obsidian p-6 mb-6" style="background: #0c0c0f;">
      <div class="text-xs mb-2" style="color: #71717a;">เส้นทางของคุณ</div>
      <div class="font-mono text-lg" style="color: #d4d4d8;">{result.pathway} → {result.mbti} / {result.enneagram}</div>
      <div class="text-xs mt-2" style="color: #71717a;">ตอบทั้งหมด: 8 ข้อ (3 คัดกรอง + 5 เฉพาะทาง)</div>
    </div>

    <div class="text-center">
      <button class="btn-primary" onclick={resetQuiz}>
        ทำแบบทดสอบอีกครั้ง
      </button>
    </div>
  {/if}
</div>

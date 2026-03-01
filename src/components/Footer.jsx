import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>B Beauty</h3>
          <p>
            مرحباً بك في متجر B Beauty الإلكتروني - وجهتك المثالية لمستحضرات التجميل 
            والعناية بالبشرة. نحن نقدم لكِ منتجات تجميلية فاخرة بجودة عالية وأسعار مناسبة.
            اكتشفِي جمالكِ مع منتجاتنا الحصرية!
          </p>
        </div>
        
        <div className="footer-section">
          <h3>روابط سريعة</h3>
          <ul>
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/favorites">المفضلة</Link></li>
            <li><Link to="/cart">السلة</Link></li>
            <li><Link to="/account">حسابي</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>سياسة الخصوصية</h3>
          <p>
            نحن نهتم بخصوصيتك ونلتزم بحماية بياناتك الشخصية. أي معلومات تُجمع عبر موقعنا 
            تُستخدم فقط لغرض معالجة طلباتك وتحسين خدماتنا. لا نقوم ببيع أو مشاركة بياناتك 
            مع أي طرف ثالث دون موافقتك الصريحة.
          </p>
        </div>
        
        <div className="footer-section">
          <h3>الشروط والأحكام</h3>
          <ul>
            <li>جميع الأسعار تشمل ضريبة القيمة المضافة (15%)</li>
            <li>التوصيل خلال 3-7 أيام عمل</li>
            <li>إمكانية الاستبدال والإرجاع خلال 14 يوم</li>
            <li>الدفع عند الاستلام أو عبر البطاقة</li>
            <li>ضمان الأصالة على جميع المنتجات</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>سياسة الشحن والإرجاع</h3>
          <p>
            <strong>الشحن:</strong> نوفر الشحن المجاني للطلبات فوق 200 ريال. مدة التوصيل 
            تتراوح بين 3-7 أيام عمل حسب المنطقة.
          </p>
          <p>
            <strong>الإرجاع:</strong> يمكنك إرجاع المنتج خلال 14 يوماً من تاريخ الاستلام 
            بشرط أن يكون في حالته الأصلية ولم يُستخدم.，我们将全额退款。
          </p>
        </div>
        
        <div className="footer-section">
          <h3>تواصل معنا</h3>
          <p>📧 البريد الإلكتروني: info@bbeauty.com</p>
          <p>📞 الهاتف: 966-55-XXX-XXXX</p>
          <p>📍 العنوان: الرياض، المملكة العربية السعودية</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>جميع الحقوق محفوظة © 2024 B Beauty. متجر إلكتروني</p>
      </div>
    </footer>
  );
}

export default Footer;


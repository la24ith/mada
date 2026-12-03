/** يضبط الوضع قبل الرسم لتجنب الوميض: يتبع الجهاز ما لم يختر الزائر غير ذلك (REQ-17) */
export function ThemeScript() {
  const code = `try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

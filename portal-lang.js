const T = {
  dashboard: {
    en: { pageTitle:'Tenvora Dashboard', brand:'Dashboard', profile:'Profile', subscription:'Subscription', quick:'Quick actions', choose:'Choose a plan', support:'Open support chat', manage:'Manage account', noSub:'No subscription yet', noSubHint:'Choose a plan from the homepage pricing section to continue.', pending:'Your payment is being reviewed and your account will be activated soon.', name:'Name', username:'Username', email:'Email', logout:'Logout', account:'Account', admin:'Admin' },
    ar: { pageTitle:'لوحة تحكم Tenvora', brand:'لوحة التحكم', profile:'الملف الشخصي', subscription:'الاشتراك', quick:'إجراءات سريعة', choose:'اختر خطة', support:'افتح دردشة الدعم', manage:'إدارة الحساب', noSub:'لا يوجد اشتراك بعد', noSubHint:'اختر خطة من قسم الأسعار في الصفحة الرئيسية للمتابعة.', pending:'جاري مراجعة الدفعة الخاصة بك وتفعيل حسابك.', name:'الاسم', username:'اسم المستخدم', email:'البريد الإلكتروني', logout:'تسجيل الخروج', account:'الحساب', admin:'الإدارة' },
    zh: { pageTitle:'Tenvora 仪表板', brand:'仪表板', profile:'个人资料', subscription:'订阅', quick:'快捷操作', choose:'选择方案', support:'打开支持聊天', manage:'管理账户', noSub:'还没有订阅', noSubHint:'请从首页价格区选择一个方案继续。', pending:'您的付款正在审核中，账户即将被激活。', name:'姓名', username:'用户名', email:'邮箱', logout:'退出登录', account:'账户', admin:'管理' }
  },
  account: {
    en: { pageTitle:'Tenvora Account', brand:'Account', dashboard:'Dashboard', support:'Support', profileInfo:'Profile information', changeEmail:'Change email', changeEmailText:'Supabase will send a verification email to confirm the new address.', newEmail:'New email', newEmailPh:'new@email.com', sendVerification:'Send verification', emailNote:'You must open the verification link sent to the new email address.', passwordSec:'Password security', passwordText:'Send a secure password reset link to your current email address.', sendReset:'Send password reset email', passwordNote:'Open the email link, then set a new password from the reset page.', usernameRules:'Username rules', usernameRulesText:'Your username is unique and can only contain English lowercase letters, numbers, and underscore.', name:'Name', username:'Username', email:'Email' },
    ar: { pageTitle:'حساب Tenvora', brand:'الحساب', dashboard:'لوحة التحكم', support:'الدعم', profileInfo:'معلومات الملف الشخصي', changeEmail:'تغيير البريد الإلكتروني', changeEmailText:'سيقوم Supabase بإرسال رسالة تحقق لتأكيد البريد الجديد.', newEmail:'البريد الجديد', newEmailPh:'new@email.com', sendVerification:'إرسال التحقق', emailNote:'يجب فتح رابط التحقق المرسل إلى البريد الجديد.', passwordSec:'أمان كلمة المرور', passwordText:'أرسل رابطًا آمنًا لإعادة تعيين كلمة المرور إلى بريدك الحالي.', sendReset:'إرسال بريد إعادة التعيين', passwordNote:'افتح رابط البريد ثم عيّن كلمة مرور جديدة من صفحة إعادة التعيين.', usernameRules:'قواعد اسم المستخدم', usernameRulesText:'اسم المستخدم فريد ولا يمكن أن يحتوي إلا على حروف إنجليزية صغيرة وأرقام وشرطة سفلية.', name:'الاسم', username:'اسم المستخدم', email:'البريد الإلكتروني' },
    zh: { pageTitle:'Tenvora 账户', brand:'账户', dashboard:'仪表板', support:'支持', profileInfo:'个人资料信息', changeEmail:'更改邮箱', changeEmailText:'Supabase 会发送验证邮件确认新地址。', newEmail:'新邮箱', newEmailPh:'new@email.com', sendVerification:'发送验证', emailNote:'请打开发送到新邮箱地址的验证链接。', passwordSec:'密码安全', passwordText:'向当前邮箱发送安全的密码重置链接。', sendReset:'发送密码重置邮件', passwordNote:'打开邮件链接，然后在重置页面设置新密码。', usernameRules:'用户名规则', usernameRulesText:'用户名必须唯一，只能使用英文小写字母、数字和下划线。', name:'姓名', username:'用户名', email:'邮箱' }
  },
  onboarding: {
    en: { pageTitle:'Tenvora Onboarding', heading:'Complete your profile', sub:'Choose your display name and a unique username before continuing.', name:'Name', namePh:'Your full name', username:'Username', usernamePh:'english_only_username', note:'Use only English letters, numbers, or underscore. No spaces, no symbols, no Arabic, no decorations.', save:'Save and continue', usernameErr:'Username must be 3-20 characters and use only English letters, numbers, or underscore.', success:'Saved successfully. Redirecting...' },
    ar: { pageTitle:'تهيئة حساب Tenvora', heading:'أكمل ملفك الشخصي', sub:'اختر اسم العرض واسم مستخدم فريد قبل المتابعة.', name:'الاسم', namePh:'اسمك الكامل', username:'اسم المستخدم', usernamePh:'english_only_username', note:'استخدم حروفًا إنجليزية أو أرقامًا أو شرطة سفلية فقط. بدون مسافات أو رموز أو عربية أو زخارف.', save:'احفظ وتابع', usernameErr:'يجب أن يكون اسم المستخدم من 3 إلى 20 حرفًا ويحتوي فقط على أحرف إنجليزية أو أرقام أو شرطة سفلية.', success:'تم الحفظ بنجاح. جارٍ التحويل...' },
    zh: { pageTitle:'Tenvora 引导设置', heading:'完善您的资料', sub:'继续之前，请选择显示名称和唯一用户名。', name:'姓名', namePh:'您的全名', username:'用户名', usernamePh:'english_only_username', note:'仅使用英文、数字或下划线。不要空格、特殊符号、阿拉伯语或装饰字符。', save:'保存并继续', usernameErr:'用户名必须为 3-20 个字符，只能使用英文字母、数字或下划线。', success:'保存成功，正在跳转...' }
  },
  subscribe: {
    en: { pageTitle:'Complete Your Subscription — Tenvora', brand:'Subscription', heading:'You are one step away 🚀', subhead:'Complete your payment to activate your plan and start growing with AI.', selected:'Your selected plan', available:'Payment method', transfer:'Transfer to this number:', account:'Account name:', copy:'Copy number', next:'I have paid — Continue', note:'Tap continue only after you complete the transfer. You will upload the receipt in the next step.', copySuccess:'Number copied successfully ✅', copyError:'Could not copy automatically. Please copy the number manually.', prepError:'Could not prepare your subscription. Please make sure the subscriptions SQL setup was executed in Supabase.', notReady:'Subscription is not ready yet.', steps:'Step 1 of 2 · Payment', secure:'🔒 Secure manual review by our team', perMonth:'/month', perYear:'/year' },
    ar: { pageTitle:'أكمل اشتراكك — Tenvora', brand:'الاشتراك', heading:'خطوة واحدة تفصلك عن الانطلاق 🚀', subhead:'أكمل عملية الدفع لتفعيل باقتك وابدأ نموّك مع الذكاء الاصطناعي.', selected:'الباقة التي اخترتها', available:'وسيلة الدفع', transfer:'حوّل إلى هذا الرقم:', account:'اسم الحساب:', copy:'نسخ الرقم', next:'أتممت الدفع — متابعة', note:'اضغط متابعة فقط بعد إتمام التحويل، وسترفع صورة الإيصال في الخطوة التالية.', copySuccess:'تم نسخ الرقم بنجاح ✅', copyError:'تعذّر النسخ تلقائيًا، يرجى نسخ الرقم يدويًا.', prepError:'تعذّر تجهيز الاشتراك. تأكد من تشغيل ملف SQL الخاص بالاشتراكات في Supabase.', notReady:'الاشتراك غير جاهز بعد.', steps:'الخطوة 1 من 2 · الدفع', secure:'🔒 مراجعة آمنة ويدوية من فريقنا', perMonth:'/شهريًا', perYear:'/سنويًا' },
    zh: { pageTitle:'完成订阅 — Tenvora', brand:'订阅', heading:'只差一步即可开始 🚀', subhead:'完成付款以激活您的方案，开启 AI 增长之旅。', selected:'您选择的方案', available:'支付方式', transfer:'请转账到此号码：', account:'账户姓名：', copy:'复制号码', next:'我已付款 — 继续', note:'请在完成转账后再点击继续，下一步上传回执。', copySuccess:'号码复制成功 ✅', copyError:'无法自动复制，请手动复制号码。', prepError:'无法准备订阅，请确认已在 Supabase 中执行订阅 SQL 设置。', notReady:'订阅尚未准备好。', steps:'第 1 步，共 2 步 · 付款', secure:'🔒 由我们团队进行安全人工审核', perMonth:'/月', perYear:'/年' }
  },
  upload: {
    en: { pageTitle:'Tenvora Upload Receipt', brand:'Receipt Center', heading:'Upload your payment receipt', sub:'Choose the best method for your receipt: pick an image from your gallery or capture the receipt directly from your camera. After upload, your payment will move to review automatically.', galleryTitle:'Choose from gallery', galleryText:'Select a screenshot or saved receipt image from your device.', cameraTitle:'Capture with camera', cameraText:'Open the camera directly and take a clear photo of the transfer receipt.', empty:'No image selected yet.<br />Your selected receipt preview will appear here.', noFile:'No file selected', upload:'Upload receipt and continue', chooseFirst:'Please choose or capture an image first.', missingSub:'Missing subscription reference. Please go back and choose your plan again.', uploaded:'Receipt uploaded successfully ✅ Your request was sent for review. Redirecting...', steps:'Step 2 of 2 · Receipt', mustUpload:'Your subscription is NOT sent to our team until you upload the receipt.', tapChoose:'Tap to choose image', previewHere:'Your receipt preview will appear here', uploading:'Sending your receipt...', uploadFailed:'Upload failed. Please try again.' },
    ar: { pageTitle:'رفع الإيصال - Tenvora', brand:'مركز الإيصالات', heading:'ارفع إيصال الدفع', sub:'اختر الطريقة الأنسب لإيصالك: صورة من المعرض أو تصوير مباشر بالكاميرا. بعد الرفع ستنتقل الدفعة تلقائيًا إلى المراجعة.', galleryTitle:'اختر من المعرض', galleryText:'اختر لقطة شاشة أو صورة الإيصال المحفوظة على جهازك.', cameraTitle:'صوّر بالكاميرا', cameraText:'افتح الكاميرا مباشرة والتقط صورة واضحة لإيصال التحويل.', empty:'لم يتم اختيار صورة بعد.<br />ستظهر هنا معاينة الإيصال المختار.', noFile:'لم يتم اختيار ملف', upload:'رفع الإيصال والمتابعة', chooseFirst:'يرجى اختيار صورة أو تصويرها أولًا.', missingSub:'مرجع الاشتراك غير موجود. ارجع واختر الخطة مرة أخرى.', uploaded:'تم رفع الإيصال بنجاح ✅ تم إرسال طلبك للمراجعة. جارٍ التحويل...', steps:'الخطوة 2 من 2 · الإيصال', mustUpload:'لن يصل اشتراكك إلى فريقنا إلا بعد رفع صورة الإيصال.', tapChoose:'اضغط لاختيار صورة', previewHere:'ستظهر هنا معاينة الإيصال', uploading:'جارٍ إرسال الإيصال...', uploadFailed:'فشل الرفع. حاول مرة أخرى.' },
    zh: { pageTitle:'上传回执 - Tenvora', brand:'回执中心', heading:'上传您的付款回执', sub:'请选择最适合的方式：从相册中选择图片，或直接使用相机拍摄回执。上传后，付款会自动进入审核。', galleryTitle:'从相册选择', galleryText:'从设备中选择截图或已保存的回执图片。', cameraTitle:'使用相机拍摄', cameraText:'直接打开相机并拍摄清晰的转账回执照片。', empty:'尚未选择图片。<br />所选回执预览将显示在这里。', noFile:'未选择文件', upload:'上传回执并继续', chooseFirst:'请先选择或拍摄图片。', missingSub:'缺少订阅引用，请返回重新选择方案。', uploaded:'回执上传成功，正在跳转到仪表板...' }
  },
  reset: {
    en: { pageTitle:'Tenvora Reset Password', heading:'Set your new password', sub:'Open this page from the reset email, then choose a strong new password.', label:'New password', ph:'Minimum 8 characters', save:'Save new password', err:'Password must be at least 8 characters.', success:'Password updated successfully. Redirecting...' },
    ar: { pageTitle:'إعادة تعيين كلمة المرور - Tenvora', heading:'عيّن كلمة المرور الجديدة', sub:'افتح هذه الصفحة من رسالة إعادة التعيين، ثم اختر كلمة مرور قوية جديدة.', label:'كلمة المرور الجديدة', ph:'8 أحرف على الأقل', save:'حفظ كلمة المرور الجديدة', err:'يجب أن تكون كلمة المرور 8 أحرف على الأقل.', success:'تم تحديث كلمة المرور بنجاح. جارٍ التحويل...' },
    zh: { pageTitle:'Tenvora 重置密码', heading:'设置新密码', sub:'请从重置邮件打开此页面，然后选择一个新的强密码。', label:'新密码', ph:'至少 8 个字符', save:'保存新密码', err:'密码至少需要 8 个字符。', success:'密码更新成功，正在跳转...' }
  },
  admin: {
    en: { pageTitle:'Tenvora Admin Dashboard', brand:'Admin Control', userDash:'User Dashboard', support:'Support Chat', logout:'Logout', pending:'Pending review', approved:'Approved', rejected:'Rejected', needsContact:'Needs contact', activeUsers:'Active users', allStatuses:'All statuses', allLogs:'All logs', approvedLogs:'Approved logs', rejectedLogs:'Rejected logs', refresh:'Refresh', subs:'Subscriptions', subsDesc:'Search any client by email and review their latest and previous subscriptions.', details:'Subscription details', detailsEmpty:'Select a subscription from the left panel to review payment details, receipt image, notes, history, and actions.', fullName:'Full name', email:'Email', username:'Username', plan:'Plan', amount:'Amount', createdAt:'Created at', reviewedAt:'Last payment review', receiptAt:'Receipt uploaded at', history:'Client subscription history', receipt:'Receipt image', receiptEmpty:'No receipt image uploaded yet.', zoom:'Zoom receipt', settings:'Plan settings', settingsDesc:'Update package prices and features. Changes will appear on the public pricing section and checkout flow.', logs:'Operations log', logsDesc:'Track approved, rejected, paused, and contact-required actions.', close:'Close', approve:'Approve', reject:'Reject', needContact:'Needs contact', pause:'Pause subscription', reactivate:'Reactivate', extend:'Extend' },
    ar: { pageTitle:'لوحة إدارة Tenvora', brand:'لوحة التحكم الإدارية', userDash:'لوحة المستخدم', support:'دردشة الدعم', logout:'تسجيل الخروج', pending:'قيد المراجعة', approved:'مقبول', rejected:'مرفوض', needsContact:'يرجى التواصل', activeUsers:'المستخدمون النشطون', allStatuses:'كل الحالات', allLogs:'كل السجلات', approvedLogs:'سجلات القبول', rejectedLogs:'سجلات الرفض', refresh:'تحديث', subs:'الاشتراكات', subsDesc:'ابحث عن أي عميل بالإيميل وراجع أحدث وأقدم اشتراكاته.', details:'تفاصيل الاشتراك', detailsEmpty:'اختر اشتراكًا من القائمة اليسرى لمراجعة الدفع وصورة الإيصال والملاحظات والسجل والإجراءات.', fullName:'الاسم الكامل', email:'البريد الإلكتروني', username:'اسم المستخدم', plan:'الخطة', amount:'المبلغ', createdAt:'تاريخ الإنشاء', reviewedAt:'آخر مراجعة للدفع', receiptAt:'تاريخ رفع الإيصال', history:'سجل اشتراكات العميل', receipt:'صورة الإيصال', receiptEmpty:'لا توجد صورة إيصال مرفوعة بعد.', zoom:'تكبير الإيصال', settings:'إعدادات الباقات', settingsDesc:'حدّث أسعار الباقات ومزاياها. ستظهر التغييرات في قسم الأسعار العام ومسار الاشتراك.', logs:'سجل العمليات', logsDesc:'تابع عمليات القبول والرفض والإيقاف وطلب التواصل.', close:'إغلاق', approve:'قبول', reject:'رفض', needContact:'يرجى التواصل', pause:'إيقاف الاشتراك', reactivate:'إعادة تفعيل', extend:'تمديد' },
    zh: { pageTitle:'Tenvora 管理面板', brand:'管理控制台', userDash:'用户仪表板', support:'支持聊天', logout:'退出登录', pending:'待审核', approved:'已通过', rejected:'已拒绝', needsContact:'请联系', activeUsers:'活跃用户', allStatuses:'所有状态', allLogs:'全部日志', approvedLogs:'通过日志', rejectedLogs:'拒绝日志', refresh:'刷新', subs:'订阅', subsDesc:'按邮箱搜索任意客户，并查看其最新和历史订阅。', details:'订阅详情', detailsEmpty:'请从左侧选择一个订阅，以查看付款详情、回执图片、备注、历史和操作。', fullName:'姓名', email:'邮箱', username:'用户名', plan:'方案', amount:'金额', createdAt:'创建时间', reviewedAt:'最近审核时间', receiptAt:'回执上传时间', history:'客户订阅历史', receipt:'回执图片', receiptEmpty:'尚未上传回执图片。', zoom:'放大回执', settings:'套餐设置', settingsDesc:'更新套餐价格和功能。更改将显示在公开价格区和结账流程中。', logs:'操作日志', logsDesc:'跟踪通过、拒绝、暂停和联系请求操作。', close:'关闭', approve:'通过', reject:'拒绝', needContact:'请联系', pause:'暂停订阅', reactivate:'重新启用', extend:'延长' }
  },
  billing: {
    en: { monthly:'Monthly', yearly:'Yearly', save:'Save 2 months', timeLeft:'Time remaining', expiresAt:'Expires at', startedAt:'Started at', expired:'Your subscription has ended. Please subscribe again.', renew:'Renew subscription', active:'Active subscription', paused:'Your subscription is paused by the admin.', noActive:'No active subscription', alreadySubscribed:'You already have an active subscription. You cannot have more than one at the same time.', days:'days', hours:'hours', minutes:'minutes', seconds:'seconds', ended:'Time ended', perYear:'/year', resume:'Resume', durationDays:'Duration (days)', errPlanNotFound:'Plan not found.', errAuth:'Please sign in first.', errGeneric:'Something went wrong, please try again.' },
    ar: { monthly:'شهري', yearly:'سنوي', save:'وفّر شهرين', timeLeft:'الوقت المتبقي', expiresAt:'ينتهي في', startedAt:'بدأ في', expired:'انتهى اشتراكك. يرجى الاشتراك مرة أخرى.', renew:'تجديد الاشتراك', active:'اشتراك فعّال', paused:'تم إيقاف اشتراكك من قبل الإدارة.', noActive:'لا يوجد اشتراك فعّال', alreadySubscribed:'لديك اشتراك فعّال بالفعل، لا يمكنك امتلاك أكثر من اشتراك في نفس الوقت.', days:'يوم', hours:'ساعة', minutes:'دقيقة', seconds:'ثانية', ended:'انتهى الوقت', perYear:'/سنويًا', resume:'استئناف', durationDays:'المدة (أيام)', errPlanNotFound:'الباقة غير موجودة.', errAuth:'يرجى تسجيل الدخول أولًا.', errGeneric:'حدث خطأ، حاول مرة أخرى.' },
    zh: { monthly:'按月', yearly:'按年', save:'省两个月', timeLeft:'剩余时间', expiresAt:'到期时间', startedAt:'开始时间', expired:'您的订阅已结束，请重新订阅。', renew:'续订', active:'有效订阅', paused:'您的订阅已被管理员暂停。', noActive:'没有有效订阅', alreadySubscribed:'您已有一个有效订阅，不能同时拥有多个订阅。', days:'天', hours:'小时', minutes:'分钟', seconds:'秒', ended:'时间结束', perYear:'/年', resume:'恢复', durationDays:'时长（天）', errPlanNotFound:'未找到方案。', errAuth:'请先登录。', errGeneric:'出错了，请重试。' }
  },
  app: {
    en: {
      pageTitle:'Tenvora AI Studio', brand:'AI Studio',
      nav_overview:'Overview', nav_channels:'Channels', nav_brief:'Brand Brief',
      nav_studio:'Content Studio', nav_schedule:'Scheduler', nav_replies:'Auto-Reply',
      nav_analytics:'Analytics', nav_dashboard:'Account', logout:'Logout',
      locked:'Upgrade your plan to unlock this', lockedCta:'View plans',
      noSub:'No active subscription', noSubHint:'Subscribe to unlock your AI marketing studio.',
      subscribeNow:'Subscribe now',
      welcome:'Welcome back', plan:'Your plan',
      ch_title:'Connect your channels', ch_desc:'Link YouTube, TikTok, or Instagram. The AI manages everything for you.',
      ch_connect:'Connect', ch_connected:'Connected', ch_disconnect:'Disconnect',
      ch_limit:'You reached your channel limit for this plan.',
      ch_handle:'Account handle (e.g. @yourbrand)', ch_manage:'Manage', ch_refresh:'Refresh', ch_link:'Link account', ch_connect_desc:'Connect securely to let the AI publish & reply for you.', ch_active:'Active', ch_notlinked:'Not linked', ch_inplan:'In your plan', ch_notinplan:'Not in your plan', ch_link_title:'Link your account', ch_link_hint:'Enter your account handle to connect. Full secure OAuth activates once your API keys are added.', ch_cancel:'Cancel', ch_confirm:'Connect', ch_open:'Open channel', ch_soon:'Coming soon', ch_soon_desc:'This platform is launching soon. Stay tuned!', ch_health:'Connection health', ch_posts:'Auto-posts', ch_replies:'Auto-replies',
      brief_title:'Brand Brief', brief_desc:'The smarter the brief, the better the AI markets your brand.',
      brief_save:'Save brief', brief_saved:'Brand brief saved ✅',
      f_brand:'Brand name', f_industry:'Industry', f_website:'Website', f_audience:'Target audience',
      f_goals:'Marketing goals', f_voice:'Brand voice', f_pillars:'Content pillars (one per line)',
      f_products:'Products / services', f_offer:'Current offer', f_dos:'Always do', f_donts:'Never do',
      f_tz:'Posting timezone', f_assets:'Brand images / logo',
      studio_title:'Content Studio', studio_desc:'The AI writes, designs, and produces videos — no music, ever.',
      studio_new:'New AI video', studio_platform:'Platform', studio_generate:'Generate with AI',
      studio_empty:'No content yet. Create your first AI video.',
      sched_title:'Smart Scheduler', sched_desc:'Pick a time — AI auto-publishes at the best moment.',
      sched_at:'Publish at', sched_save:'Schedule', sched_auto:'Let AI pick the best time',
      rep_title:'Auto-Reply', rep_desc:'AI replies to comments and DMs, and invites people to your DMs.',
      rep_new:'New rule', rep_scope:'Scope', rep_comment:'Comment', rep_dm:'Direct message',
      rep_keywords:'Trigger keywords (comma separated, empty = all)', rep_template:'Reply guidance',
      rep_movedm:'Invite them to DM', rep_enabled:'Enabled', rep_save:'Save rule',
      an_title:'Analytics', an_desc:'Track growth, engagement, and reach.', an_soon:'Connect a channel to see live analytics.',
      status_draft:'Draft', status_generating:'Generating…', status_ready:'Ready', status_scheduled:'Scheduled',
      status_publishing:'Publishing…', status_published:'Published', status_failed:'Failed',
      noMusic:'🎵🚫 No music — by design', usage:'Used', of:'of', unlimited:'Unlimited'
    },
    ar: {
      pageTitle:'استوديو Tenvora الذكي', brand:'الاستوديو الذكي',
      nav_overview:'نظرة عامة', nav_channels:'القنوات', nav_brief:'هوية العلامة',
      nav_studio:'استوديو المحتوى', nav_schedule:'الجدولة', nav_replies:'الرد الآلي',
      nav_analytics:'التحليلات', nav_dashboard:'الحساب', logout:'تسجيل الخروج',
      locked:'قم بترقية باقتك لفتح هذه الميزة', lockedCta:'عرض الباقات',
      noSub:'لا يوجد اشتراك فعّال', noSubHint:'اشترك الآن لفتح استوديو التسويق الذكي الخاص بك.',
      subscribeNow:'اشترك الآن',
      welcome:'أهلاً بعودتك', plan:'باقتك',
      ch_title:'اربط قنواتك', ch_desc:'اربط يوتيوب أو تيك توك أو إنستجرام، ودع الذكاء الاصطناعي يدير كل شيء.',
      ch_connect:'ربط', ch_connected:'مرتبط', ch_disconnect:'فصل',
      ch_limit:'وصلت إلى الحد الأقصى للقنوات في باقتك.',
      ch_handle:'معرّف الحساب (مثل @علامتك)', ch_manage:'إدارة', ch_refresh:'تحديث', ch_link:'ربط الحساب', ch_connect_desc:'اربط حسابك بأمان ليتولّى الذكاء الاصطناعي النشر والرد نيابةً عنك.', ch_active:'نشط', ch_notlinked:'غير مرتبط', ch_inplan:'ضمن باقتك', ch_notinplan:'غير متاح في باقتك', ch_link_title:'اربط حسابك', ch_link_hint:'أدخل معرّف حسابك للربط. يتفعّل الربط الآمن الكامل (OAuth) فور إضافة مفاتيح الـ API.', ch_cancel:'إلغاء', ch_confirm:'ربط', ch_open:'فتح القناة', ch_soon:'قريباً', ch_soon_desc:'هذه المنصة ستتوفّر قريباً. ترقّبوا!', ch_health:'حالة الاتصال', ch_posts:'النشر التلقائي', ch_replies:'الردود التلقائية',
      brief_title:'هوية علامتك التجارية', brief_desc:'كلما كانت معلوماتك أدق، سوّق الذكاء الاصطناعي لعلامتك بشكل أفضل.',
      brief_save:'حفظ الهوية', brief_saved:'تم حفظ هوية العلامة ✅',
      f_brand:'اسم العلامة', f_industry:'المجال', f_website:'الموقع الإلكتروني', f_audience:'الجمهور المستهدف',
      f_goals:'أهداف التسويق', f_voice:'نبرة العلامة', f_pillars:'محاور المحتوى (واحد بكل سطر)',
      f_products:'المنتجات / الخدمات', f_offer:'العرض الحالي', f_dos:'افعل دائماً', f_donts:'لا تفعل أبداً',
      f_tz:'توقيت النشر', f_assets:'صور العلامة / الشعار',
      studio_title:'استوديو المحتوى', studio_desc:'الذكاء الاصطناعي يكتب ويصمم وينتج الفيديوهات — بدون موسيقى إطلاقاً.',
      studio_new:'فيديو ذكي جديد', studio_platform:'المنصة', studio_generate:'أنشئ بالذكاء الاصطناعي',
      studio_empty:'لا يوجد محتوى بعد. أنشئ أول فيديو ذكي لك.',
      sched_title:'الجدولة الذكية', sched_desc:'اختر الوقت، وسينشر الذكاء الاصطناعي تلقائياً في أفضل لحظة.',
      sched_at:'انشر في', sched_save:'جدولة', sched_auto:'دع الذكاء الاصطناعي يختار أفضل وقت',
      rep_title:'الرد الآلي', rep_desc:'الذكاء الاصطناعي يرد على التعليقات والرسائل، ويدعو الناس إلى الخاص.',
      rep_new:'قاعدة جديدة', rep_scope:'النطاق', rep_comment:'تعليق', rep_dm:'رسالة خاصة',
      rep_keywords:'كلمات مفتاحية (افصل بفاصلة، فارغ = الكل)', rep_template:'إرشاد الرد',
      rep_movedm:'ادعُهم إلى الخاص', rep_enabled:'مُفعّل', rep_save:'حفظ القاعدة',
      an_title:'التحليلات', an_desc:'تابع النمو والتفاعل والوصول.', an_soon:'اربط قناة لعرض التحليلات المباشرة.',
      status_draft:'مسودة', status_generating:'جارٍ الإنشاء…', status_ready:'جاهز', status_scheduled:'مجدول',
      status_publishing:'جارٍ النشر…', status_published:'منشور', status_failed:'فشل',
      noMusic:'🎵🚫 بدون موسيقى — بشكل مقصود', usage:'المستخدم', of:'من', unlimited:'غير محدود'
    },
    zh: {
      pageTitle:'Tenvora AI 工作室', brand:'AI 工作室',
      nav_overview:'概览', nav_channels:'频道', nav_brief:'品牌简介',
      nav_studio:'内容工作室', nav_schedule:'排期', nav_replies:'自动回复',
      nav_analytics:'分析', nav_dashboard:'账户', logout:'退出登录',
      locked:'升级套餐以解锁此功能', lockedCta:'查看套餐',
      noSub:'没有有效订阅', noSubHint:'订阅以解锁您的 AI 营销工作室。',
      subscribeNow:'立即订阅',
      welcome:'欢迎回来', plan:'您的套餐',
      ch_title:'连接您的频道', ch_desc:'连接 YouTube、TikTok 或 Instagram，让 AI 为您管理一切。',
      ch_connect:'连接', ch_connected:'已连接', ch_disconnect:'断开',
      ch_limit:'您已达到此套餐的频道上限。',
      ch_handle:'账户标识（例如 @yourbrand）', ch_manage:'管理', ch_refresh:'刷新', ch_link:'关联账户', ch_connect_desc:'安全连接，让 AI 为您发布和回复。', ch_active:'活跃', ch_notlinked:'未关联', ch_inplan:'包含在您的套餐中', ch_notinplan:'套餐不包含', ch_link_title:'关联您的账户', ch_link_hint:'输入账户标识以连接。添加 API 密钥后将启用完整安全 OAuth。', ch_cancel:'取消', ch_confirm:'连接', ch_open:'打开频道', ch_soon:'即将推出', ch_soon_desc:'该平台即将上线，敬请期待！', ch_health:'连接状态', ch_posts:'自动发布', ch_replies:'自动回复',
      brief_title:'品牌简介', brief_desc:'简介越详细，AI 营销效果越好。',
      brief_save:'保存简介', brief_saved:'品牌简介已保存 ✅',
      f_brand:'品牌名称', f_industry:'行业', f_website:'网站', f_audience:'目标受众',
      f_goals:'营销目标', f_voice:'品牌语气', f_pillars:'内容支柱（每行一个）',
      f_products:'产品/服务', f_offer:'当前优惠', f_dos:'务必', f_donts:'切勿',
      f_tz:'发布时区', f_assets:'品牌图片/标志',
      studio_title:'内容工作室', studio_desc:'AI 撰写、设计并制作视频 — 永不配乐。',
      studio_new:'新建 AI 视频', studio_platform:'平台', studio_generate:'用 AI 生成',
      studio_empty:'暂无内容，创建您的第一个 AI 视频。',
      sched_title:'智能排期', sched_desc:'选择时间，AI 在最佳时刻自动发布。',
      sched_at:'发布于', sched_save:'排期', sched_auto:'让 AI 选择最佳时间',
      rep_title:'自动回复', rep_desc:'AI 回复评论和私信，并邀请用户私信。',
      rep_new:'新规则', rep_scope:'范围', rep_comment:'评论', rep_dm:'私信',
      rep_keywords:'触发关键词（逗号分隔，留空=全部）', rep_template:'回复指引',
      rep_movedm:'邀请私信', rep_enabled:'启用', rep_save:'保存规则',
      an_title:'分析', an_desc:'跟踪增长、互动和触达。', an_soon:'连接频道以查看实时分析。',
      status_draft:'草稿', status_generating:'生成中…', status_ready:'就绪', status_scheduled:'已排期',
      status_publishing:'发布中…', status_published:'已发布', status_failed:'失败',
      noMusic:'🎵🚫 无音乐 — 设计如此', usage:'已用', of:'/', unlimited:'无限'
    }
  }
};

export function getPortalText(page, lang) {
  return (T[page] && T[page][lang]) || T[page].en;
}

// Apply a flat translation object to all [data-i18n] / [data-i18n-ph] nodes on the page.
// Keys ending with _html are injected as innerHTML.
export function translatePage(dict, fallback) {
  fallback = fallback || {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    let v = dict[k]; if (v == null) v = fallback[k];
    if (v != null) { if (k.indexOf('_html') > -1) el.innerHTML = v; else el.textContent = v; }
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const k = el.getAttribute('data-i18n-ph');
    let v = dict[k]; if (v == null) v = fallback[k];
    if (v != null) el.setAttribute('placeholder', v);
  });
}

export function getStatusLabel(lang, status) {
  const map = {
    en: { pending_payment: 'Pending payment', pending_review: 'Pending review', approved: 'Active', rejected: 'Rejected', needs_contact: 'Please contact support', paused: 'Paused', expired: 'Expired', closed: 'Closed', open: 'Open' },
    ar: { pending_payment: 'في انتظار الدفع', pending_review: 'قيد المراجعة', approved: 'فعّال', rejected: 'مرفوض', needs_contact: 'يرجى التواصل', paused: 'موقوف', expired: 'منتهٍ', closed: 'منتهية', open: 'مفتوحة' },
    zh: { pending_payment: '等待付款', pending_review: '审核中', approved: '生效中', rejected: '已拒绝', needs_contact: '请联系客服', paused: '已暂停', expired: '已过期', closed: '已关闭', open: '打开' }
  };
  return (map[lang] && map[lang][status]) || (map.en[status]) || status;
}

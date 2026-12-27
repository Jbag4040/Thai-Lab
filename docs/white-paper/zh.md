[English](README.md) | **中文** | [हिन्दी](hi.md) | [Español](es.md) | [العربية](ar.md) | [Français](fr.md)

# 一个引擎，多种语言：Thai Lab 模板的设计

2026 年 12 月 26 日 · Jonathan Philip Mayo

*由英文版机器翻译，尚未经母语者审校。如有出入，以英文版为准。*

## 摘要

使用这个模板，无需重写程序就能新增一门语言。程序分为两部分：负责教学的引擎，以及包含某一门语言全部内容的语言包。

该模板目前以 [Thai Lab](https://jmayo-dev.com/Thai-Lab/) 的形式运行。这是一个免费的网页应用，提供两门完整课程：面向英语使用者的泰语课程，以及面向泰语使用者的美式英语课程。每门课程有 920 多节课、约 1,550 个单词、156 段对话、5,400 多条录音，以及 A1 至 B2 级别的模拟考试。

对于想要使用、资助或在此基础上开发的人，有三点很重要：

- **教学方法可以迁移。** 主要的设计选择以 17 份已发表的资料为依据，而且没有一项选择依赖于泰语本身。
- **引擎不涉及任何具体语言。** 一项自动测试仅凭一个语言包就建成了一门小型西班牙语课程，证明了这一点。
- **证据尚有缺口。** 软件经过了充分测试，但学习者究竟能学到多少从未测量过，泰语内容也还没有经过母语者审校。

## 问题

语言学习程序的大部分工作并不专属于某一门语言，却往往要为每门语言重做一遍。复习日程、题型、听力、口语练习、离线使用和进度保存，这些问题在西班牙语和泰语中是一样的。

真正不同的部分则容易被低估。泰语有五个声调和自己的文字。英语有单词重音，拼写也不规则。如果程序把这些差异藏在代码里，它就只能教最初为之编写的那门语言。

这个模板用一条规则来解决：凡是只适用于一门语言的内容，都放进该语言的语言包。这样，引擎的改进能惠及每门课程，编写课程的人也可以专注于语言，而不是软件。

## 教学方式

每天的学习从一个按钮开始：应用先复习快要忘记的单词，再教一节短课，然后轮流进行听力、口语、对话和阅读。每个环节都对应一项研究发现。

| 研究发现 | 引擎的做法 |
|---|---|
| 间隔练习对语言学习有中等到较大的效果 [1] | 单词、字母和完整句子按日程重复出现 |
| 可以根据人的遗忘规律预测最佳复习时机 [2] | 开放的记忆模型在回忆概率约为 90% 时安排复习 |
| 遇到次数越多的单词掌握得越好 [3] | 用额外的句子和 26 集故事，重复那些原本只出现一次的单词 |
| 课程应兼顾输入、输出、语言学习和流利度 [4] | 每日学习在四者之间轮换 |
| 引导学习者自己改正错误，比直接给出答案更有效 [5] | 第一次答错时给出提示，并允许再试一次 |
| 用更短的时间重复同一段讲述可以提高流利度 [6, 7] | 学习者依次用 60 秒、45 秒和 30 秒复述每集故事 |
| 与计算机对话在有明确目标时帮助最大 [8] | 口语任务，每个任务有三件事要完成 |
| 听多种嗓音能训练听力，对声调和元音都有效 [9, 10] | 用四种嗓音进行语音训练 |
| 手写能加快学习新文字 [15, 16, 17] | 先描写字母，再凭记忆书写，可在屏幕或纸上进行 |
| 每天只要求一节课，能让更多人坚持下去 [14] | 完成一次学习即可保持连续记录 |

有两项功能的证据不一致，因此应用提供这些功能但不评分。把自己的音高与示范对照，在一项研究中有帮助 [11]，在另一项中则没有 [12]。跟着录音一起说似乎有助于节奏，但对单个音的效果尚不清楚 [13]。

内容还遵循一条规则，它是设计上的选择，而非研究结论：教人们真正会说的话。课程中有 “What does your brother do?”（你哥哥是做什么工作的？），而自动检查会拒绝 “What does your sibling do for work?” 这种没有人会说的句子。

## 程序结构

引擎向语言包索取单词、句子和规则，并据此生成课程。程序代码中约四分之一是引擎，约三分之二是语言内容，其余是专为泰国制作的图片和工具。

![新增一门语言只需新增一个语言包，引擎不变](images/zh-design.png)

语言包中没有的内容，应用就不显示。没有声调的语言不会出现声调训练，没有考试的课程也不会出现考试页面。

技术上刻意保持简单：只用 HTML、CSS 和 JavaScript，不用框架，也不添加其他软件包。它可以在任何现代浏览器中运行，可以免费托管，无需应用商店就能安装到手机和电脑上，课程保存后还能离线使用。只有两部分需要服务器：登录以同步进度，以及可选的 AI 导师。

## 制作一门新语言

课程远在完成之前就可以使用。起步需要四个部分，其余可以随后补充；语言包中尚未有的内容，应用会直接略去。

| 语言包的组成部分 | 包含的内容 | 时间 |
|---|---|---|
| 语言文件 | 字母、答案的比对方式、课程顺序 | 起步时 |
| 单词与主题 | 带释义和读音的单词、句子，每个主题两段对话 | 起步时 |
| 目标 | 每个单元让学习者能做什么（“我能……”） | 起步时 |
| 界面文字 | 用学习者的语言写成的所有按钮和提示 | 起步时 |
| 录音 | 每个单词和句子一条；在此之前由设备自带的语音朗读 | 之后 |
| 语法、说明、故事、阅读 | 短课、用法说明、较长的文章 | 之后 |
| 书写与发音练习 | 每个字母的笔画路径、要练习的音 | 之后 |
| 考试及备考练习 | 以该语言自己的权威考试为蓝本 | 最后 |

步骤依次为：

1.  复制更接近的语言包：使用拉丁字母的语言选英语包，有独立文字或声调的语言选泰语包。
2.  编写三个主题：问候、人物和食物。
3.  运行检查工具，它会用通俗的语言列出缺少的内容。
4.  在继续编写之前，请母语者修改这三个主题。在这里发现的错误，就不会在后面几十个主题中重复出现。
5.  编写第一个级别的其余内容，从最常用的单词开始，然后发布。
6.  加入录音、语法、阅读和更高的级别。考试放在最后。

第一个级别约有 18 个主题和 500 个单词，本身就值得发布。与 Thai Lab 规模相当的课程有 79 个主题、约 1,550 个单词、2,200 个句子和 156 段对话。

完成的语言包有两种发布方式。放在现有程序中，它与其他语言共用一个引擎和一个网址。作为独立程序，它有自己的名称和外观，但引擎的改进必须逐一复制过去。第一种方式目前已用于两门课程；第二种还没有人尝试过。

## 如何保证质量

每项改动在上线之前都必须通过 24 个自动测试文件。它们对课程的保护是人工校对做不到的。

| 出现以下情况时，测试会阻止发布 | 意义 |
|---|---|
| 单词在教授之前就被使用 | 初学者不会被问到没学过的内容 |
| 单词或句子失去了保存进度所用的名称 | 修改课程文字不会抹掉任何人的进度 |
| 文字没有录音，或录音没有对应的文字 | 不会没有声音，也不会读错内容 |
| 朗读了没有人会说的英语句子（每门新语言有自己的清单） | 课程在扩充时依然自然 |
| 考试中出现课程从未练习过的题型 | 考试只考教过的内容 |
| 引擎中出现了某门语言的名称 | 模板始终是模板 |
| 在真实浏览器中，页面空白、过宽，或文字太淡而无法阅读 | 学习者确实能使用做出来的东西 |

最后一项测试是在 2026 年 12 月 26 日对程序进行全面测试之后加入的。自动测试已经答对了每节课的每道题，但考试页面却在深色背景上显示深色文字。按钮可以正常使用，所以只按按钮的测试没有发现任何问题。现在，新的语言从一开始就有这层保护。

## 已测量的内容

课程内容与自己的考试进行了对照，并针对缺少的部分编写了新课，共增加 15 个主题和 31 节语法课。

![图表：课程至少教授每份考试 98.5% 的单词](images/zh-exam-words.png)

2026 年 12 月的其他结果：

- **课程运行正常。** 脚本在真实浏览器中完成了 3,706 节课，包括两门课程及其练习。38,134 个正确答案全部被接受。
- **录音在噪声中也能听懂。** 当噪声与人声一样大时，语音识别程序能正确识别 80% 至 92% 的文字，因嗓音而异。录音优化之前为 63% 至 73%。
- **泰语声调清晰。** 音高测试显示，519 个录音声调中有 511 个与预期一致。
- **考试保持了真实考试的结构。** 其组成部分、题目数量、时间和及格分数与 [LanguageCert A1](https://languagecert.org/en/language-exams/english/languagecert-international-esol/a1-preliminary-2275) 以及剑桥的 [A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/)、[B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/) 和 [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/) 相同，文字均为原创。它们是模拟考试：未经认证，与上述考试机构没有关联。

## 局限

软件走在了证据前面，读者在依赖它之前应考虑以下几点。

- **学习效果尚未测量。** 引用的研究只指明方向。它们大多针对英语或汉语普通话声调的学习者，且常在课堂中进行，没有一项测试过本程序。
- **泰语内容尚未经母语者审校。** 它已对照词典、拼写规则和发音数据检查过。这样能发现错误，但发现不了生硬的句子。
- **嗓音由计算机生成。** 四种泰语嗓音是同一嗓音的四种变化，多样性不如研究中使用的真人。
- **课程规模小于其级别名称所示。** 它教授约 1,550 个单词；B2 学习者通常掌握数千个。在这里通过模拟考试只是一个参考，不是证明。
- **真实设备的测试最少。** 自动测试只在 Chrome 中运行，没有在 Safari 或真实手机上运行。
- **有些部分仍只支持泰语和英语：** 考试读取程序、AI 导师的指令、背景图片和语音制作工具。要支持第三门语言，每一项都需要修改。

## 下一步

按以下顺序完成四步，就能把可用的模板变成经过验证的模板：

1.  **请母语者审校泰语课程，** 先审句子，再审录音。应用中有专门的页面，可将结果保存为电子表格。
2.  **制作一门小型的第三语言：** 三个主题，由母语者审校。这样就能知道一个主题实际需要多长时间，目前还没有人知道。
3.  **测量学习效果。** 应用已经在开始时、30 天后和 90 天后提供相同的检测。一组志愿者完成全部三次，就能得到第一批真实数据。
4.  **录制真人语音，** 从最常用的单词开始。两三位说话者（有男有女）比一位录制更多单词的说话者更有价值。

## 参考文献

1.  Kim & Webb (2022). The effects of spaced practice on second language learning. *Language Learning, 72*(1). [链接](https://ir.lib.uwo.ca/etd/8600/)
2.  Ye, Su & Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *ACM SIGKDD*. [链接](https://doi.org/10.1145/3534678.3539081)
3.  Uchihara, Webb & Yanagisawa (2019). The effects of repetition on incidental vocabulary learning. *Language Learning, 69*(3). [链接](https://doi.org/10.1111/lang.12343)
4.  Nation (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1). [链接](https://doi.org/10.2167/illt039.0)
5.  Lyster & Saito (2010). Oral feedback in classroom SLA. *Studies in Second Language Acquisition, 32*(2). [链接](https://doi.org/10.1017/S0272263109990520)
6.  Nation (1989). Improving speaking fluency. *System, 17*(3).
7.  de Jong & Perfetti (2011). Fluency training in the ESL classroom. *Language Learning, 61*(2). [链接](https://doi.org/10.1111/j.1467-9922.2010.00620.x)
8.  Hou & Min (2025). Dialogue-based computer-assisted language learning systems for second language speaking development. *ReCALL*. [链接](https://doi.org/10.1017/S0958344025100268)
9.  Uchihara, Karas & Thomson (2025). High variability phonetic training (HVPT). *Studies in Second Language Acquisition*. [链接](https://doi.org/10.1017/S0272263125100879)
10. Zhang, Cheng & Zhang (2021). The role of talker variability in nonnative phonetic learning. *Journal of Speech, Language, and Hearing Research, 64*(12). [链接](https://doi.org/10.1044/2021_JSLHR-21-00181)
11. Chen (2024). Computer-aided feedback on the pronunciation of Mandarin Chinese tones. *Computer Assisted Language Learning, 37*(3). [链接](https://doi.org/10.1080/09588221.2022.2037652)
12. Cheng (2017). Can visual feedback improve English speakers’ Mandarin tone production? Boston University. [链接](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003)
13. Whitworth (2024). Shadowing for pronunciation: A systematic review. University of Oxford（硕士论文）. [链接](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
14. Yu (2020). Improving the streak. Duolingo 关于自家应用的报告，未经同行评审. [链接](https://blog.duolingo.com/improving-the-streak)
15. Berninger et al. (1997). Treatment of handwriting problems in beginning writers. *Journal of Educational Psychology, 89*(4). [链接](https://doi.org/10.1037/0022-0663.89.4.652)
16. Wiley & Rapp (2021). The effects of handwriting experience on literacy learning. *Psychological Science, 32*(7). [链接](https://doi.org/10.1177/0956797621993111)
17. Li & James (2016). Handwriting generates variable visual output to facilitate symbol learning. *Journal of Experimental Psychology: General, 145*(3). [链接](https://doi.org/10.1037/xge0000134)

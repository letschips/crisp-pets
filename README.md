# Crisp Pets

Codex 桌面版可以养一只宠物：它站在窗口一角，你写代码时它在忙，任务完成时它跳一下。宠物的文件就放在本机 `~/.codex/pets/` 里，一个 `pet.json` 加一张雪碧图。

Crisp Pets 把这只宠物带进 Obsidian。它直接读 Codex 的宠物文件，不需要转换，也不需要另做形象；在 Codex 里换了宠物，切回 Obsidian 时这边也跟着换。

没有 Codex 宠物也能用：插件自带一只原创像素宠物「薯条」。

[![Obsidian](https://img.shields.io/badge/Obsidian-v1.6.0%2B-blue.svg)](https://obsidian.md)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](LICENSE)
[![Crisp Suite](https://img.shields.io/badge/Crisp-Suite-orange.svg)](https://github.com/letschips)

## 宠物会做什么

| 你在 Obsidian 里 | 宠物 |
| --- | --- |
| 没有操作 | 待着，偶尔眨眼 |
| 在编辑器里打字 | 忙起来；停笔几秒后转为等待 |
| 切到阅读视图 | 认真看 |
| 当前笔记勾掉一项任务 | 跳一下 |
| 拖着它往左或往右 | 跑起来 |
| 鼠标移动 | 朝鼠标方向看（v2 宠物有 16 个朝向） |

宠物可以拖到窗口任意位置，位置会记住。系统开启「减少动态效果」时只显示静止的第一帧。窗口在后台时动画暂停。

## 新建圆盘（需要激活）

点一下宠物，周围展开一圈入口：笔记、速记、任务、导图、白板、录音、内容项目、番茄。点哪个就新建哪个，宠物站在中间。

- 笔记和白板用 Obsidian 自带功能，其余来自对应的 Crisp 插件。没装的不显示，不想要的可以在设置里关掉。
- 圆盘的颜色默认跟随当前外观，也可以在设置里固定成浅灰、雾蓝、灰绿、藕粉、晒蓝或墨黑。
- 宠物靠边时，会先跑到放得下整圈的位置，用完再跑回去。
- 圆盘中间平时显示今日贡献和连续天数；Crisp Focus 正在计时，就显示倒计时和任务名，番茄那一格变成暂停、继续或跳过休息。
- 命令 `Open create ring` 在鼠标处打开圆盘，可以自己设快捷键。隐藏了宠物也能用。
- 键盘：方向键或 Tab 选择，Enter 确认，数字键直接打开对应的一项，Esc 关闭。

## 和其他 Crisp 插件联动（需要激活）

- **把文字拖给宠物，记成一条 Pulse 速记**：在编辑器里选中一段文字，按住选区拖到宠物身上松手。从编辑器拖来的速记会带上原笔记的出处链接；同一段拖两次不会重复记，会打开原来那条。需要 Crisp Pulse 1.26.0 或更高版本。
- **专注联动**：Crisp Focus 专注期间宠物一直在忙，完成一个番茄时跳一下并说一句；休息结束时提醒你开始下一个。
- **今天的状态**（Crisp Pulse 1.26.0+）：当天第一次有产出时打个招呼，连续天数到 3、7、14、21、30、50、100 天等节点时庆祝一下，18 点后还有没去处的速记会提醒一次。

提醒都是宠物头顶的一句短话，几秒后消失；同类提醒有冷却时间，不会刷屏。也可以用键盘操作：Tab 选中宠物，Enter 打开圆盘。

## 宠物从哪里来

- 自带「薯条」。本机没有 Codex 宠物时显示它；已有宠物的不会被换掉，想用它可以在设置页里选。
- 默认读取 Codex 的宠物目录：`$CODEX_HOME/pets`，没设 `CODEX_HOME` 时是 `~/.codex/pets`。设置页里可以换成别的目录。
- 支持 Codex 的两种宠物格式：v1（9 行动作）和 v2（多两行朝向）。尺寸不符或版本不认识的宠物会在设置页标出原因，不会显示。
- 「跟随 Codex」打开时，显示 Codex 当前选中的那只。Codex 内置的云端宠物在本机没有图片，这时用你在设置页选的那只。
- 读取 Codex 当前选择依赖 Codex 自己的配置文件，Codex 改了格式时只会退回你的选择，不会报错。

插件只读这些文件，不修改 Codex 的任何数据。

## 激活

未激活时，宠物显示、选宠物、跟随 Codex 和上面表格里的基础动作都可以直接使用；新建圆盘、拖文字记速记、Focus 与 Pulse 联动需要激活码。

- 支持 Crisp Suite 全家桶授权码或单款授权码，在设置页「软件授权与激活」里输入。
- 库里已经激活过其他 Crisp 插件时，Crisp Pets 启动后会自动继承授权。
- 授权码先在本地用内置的 Ed25519 公钥验签。激活时和每次启动后，会在后台向 `https://license.letschips.xyz/api/verify-device` 核对一次吊销状态与设备数；首次激活需要联网，核验通过后本机可离线使用最长 45 天，之后联网一次即可续期；网络较慢时首次核验最多等 10 秒并自动重试一次。只有服务端明确拒绝才会停用。
- 除上述授权核对外，插件不发出任何网络请求，不收集使用数据。

## 安装

### 通过 BRAT 安装

1. 安装并启用 Obsidian42 - BRAT 插件。
2. 命令面板执行 `BRAT: Add a beta plugin for testing`。
3. 输入 `letschips/crisp-pets`，添加后在「第三方插件」里启用 Crisp Pets。

### 手动安装

1. 从 [Releases](https://github.com/letschips/crisp-pets/releases) 下载 `main.js`、`manifest.json`、`styles.css`。
2. 放进库目录下的 `.obsidian/plugins/crisp-pets/`。
3. 重启 Obsidian 或在设置里重新加载插件，然后启用 Crisp Pets。

仅支持桌面端：Codex 宠物文件在库外，只有桌面端能读取。

命令面板里有 `Show or hide pet`、`Open create ring`、`Reload pets from disk` 三条命令。

## 授权与许可

Crisp Pets 是专有商业软件，版权归作者 letschips 所有。详细条款见 [LICENSE](LICENSE)。自带宠物「薯条」是 letschips 的原创形象，随插件授权；其他宠物形象归各自作者所有。Codex 是 OpenAI 的产品，本插件与 OpenAI 无关。

- 作者主页：小红书 [@letschips](https://xhslink.cn/m/3MwtKu4822b)
- 公众号：来吃薯条儿

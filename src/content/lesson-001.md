---
puppeteer:
  format: A4
  printBackground: true
  margin:
    top: 18mm
    right: 20mm
    bottom: 18mm
    left: 20mm
---

<!-- @import "../.crossnote/style.less" -->

<div class="lesson-header">
  <p class="lesson-series">RoboMaster 算法组基础教学</p>
  <h1>算法开发 0 基础入门课</h1>
  <p class="lesson-subtitle">第一课：环境搭建</p>
  <p class="lesson-author"><span>作者：</span><strong>五水</strong></p>
</div>

[TOC]

## 环境概览

1. 科学上网
2. vscode
3. git 环境与 github（或gitlab）
4. Linux 环境（双系统或 WSL）
5. AI 与 Agent


## 科学上网

### 喵喵工具的下载

访问下面的网址下载 `科学的喵喵工具/sparkle-windows-1.26.9-x64-setup.exe`
其中 `*.exe` 为 windows 版本，`*.deb` 为 Ubuntu, Debian 等 Linux Debian 系衍生发行版的版本。
https://pan.ustc.edu.cn/share/index/36246c55017b493aa1b2

### 订阅的购买

访问下面的网址自行购买上网工具（可直接点击链接，或复制完整网址到浏览器打开）

愿意的也可以在注册时填写我的邀请码：**agJybyxp**

https://gw-2.smjc2.com/#/register?code=agJybyxp

这是我自己认为便宜好用的喵喵网站（有其他工具或渠道的也可以用自己的）

![](resource/pic1.png)

建议可以购买年付套餐，比较划算，一般人用量 12.99 的就够了

需要注意的是，这个工具的大部分节点是**机房IP**，只有少数几个足够纯净可以在不风控的情况下使用 AI。

加入战队后我会用我的家宽服务器为大家提供纯净网络节点，大家暂时可以不用自行购买家宽。

**以及我自己搭建了 AI 中转站，小范围享受。详见第 5 节：AI 与 Agent**

**需要注意上网址为字符编码随机排列。不是作者编辑的结果。**

### 工具的使用

**请确保你已经正确完成上述两个步骤**

购买订阅后，可以在 `仪表盘` 点击 `一键订阅` ，然后点击 `复制订阅地址`
![](resource/pic2.png)

然后你的粘贴板获得类似于这样的网址
`https://sub-1.smjcdh.top/smjc/api/v1/client/subscribe?token=674c***************`

然后打开 1.1 节安装的 sparkle（首次运行时可能需要右键使用管理员运行）
![](resource/pic3.png)

点击到如图位置（可能叫订阅管理）在最上面的文本框中粘贴刚才获得的网址，然后点击 `导入`。然后在下面点击选中 `三毛机场`，使其变成蓝色选中状态。

然后点击 `代理组` ，点击 `三毛机场` ，选中好用的节点，推荐新加坡或美国。

节点右边的数字表示延迟，数字越小表示延迟越小，质量往往越高（延迟小，下载和上传速度不一定快，我个人感觉 2x 新加坡下载最快，需要下载大文件就用它）点击数字或右上角仪表盘一样的图标可以刷新测速。

![](resource/pic4.png)

而后点击 `系统代理` 即可使用，有的时候还需要打开 `虚拟网卡` （例如使用终端等）。此处不作原理赘述，有需要的可以自行 AI。



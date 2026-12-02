## VS Code

先做一个可以带进后面三节的小项目。假设温度传感器连续返回 18、21、24 三个读数，我们要在终端看到它们的平均值 `21.0`。本节使用桌面版 VS Code 和 Python 3，只用 Python 标准库。

### 打开项目，选对解释器

1. 安装 [VS Code 桌面版](https://code.visualstudio.com/download) 和 [Python 3](https://www.python.org/downloads/)。Windows 安装完成后，新开一个 PowerShell，输入 `py -3 --version`。macOS 或 Ubuntu 在终端输入 `python3 --version`。看到 `Python 3.x.y` 就可以继续。
2. 在自己的文档目录里新建文件夹 `sensor-lab`。启动 VS Code，选择 **文件 → 打开文件夹**，打开刚创建的文件夹。左侧资源管理器的顶层应显示 `SENSOR-LAB`。
3. 点击活动栏的**扩展**图标，搜索 `@id:ms-python.python`，安装 Microsoft 发布的 **Python** 扩展。回到资源管理器，点击文件夹旁的**新建文件**，输入 `readings.py`。
4. 保持这个文件打开，按 `F1` 打开命令面板，运行 **Python: Select Interpreter**，选中第 1 步安装的 Python 3。扩展负责调用解释器，你可以点击窗口底部显示的 Python 版本更换它。

![VS Code 工作区，A 是活动栏，B 是文件树，C 是编辑区，D 是终端所在的面板，E 是状态栏](../../public/course-assets/lesson-001/vscode-layout.png)

图中可以按 B → C → D 的顺序操作：从 B 打开文件，在 C 写代码，到 D 看输出。第一次运行时，一个编辑区就够用。截图来自 Microsoft 的 [VS Code 用户界面文档](https://code.visualstudio.com/docs/editing/getting-started/userinterface)，按 [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/) 许可使用。

### 运行三个传感器读数

把下面的代码放入 `readings.py`，保留函数前后的空行与函数体的缩进，按 `Ctrl+S`（macOS 用 `⌘S`）保存。

```python
def mean_reading(values):
    return sum(values) / len(values)


if __name__ == "__main__":
    print(mean_reading([18, 21, 24]))
```

点击编辑器右上角的三角按钮 **Run Python File**。下方面板切换到 **Terminal（终端）**，运行命令之后应单独出现一行 `21.0`。想知道输出确实来自这个文件？把最后一个读数改为 `30`，保存并再运行一次。结果应变为 `23.0`。把它改回 `24` 并保存，后面用这一版做第一次提交。

也可以用 **终端 → 新建终端** 手动运行。在 Windows PowerShell 输入 `py -3 readings.py`，在 macOS 或 Ubuntu 输入 `python3 readings.py`。若提示找不到文件，在 PowerShell 用 `dir`、在 macOS 或 Ubuntu 用 `ls` 列出当前目录，确认其中有 `readings.py`。如果只能看到 `sensor-lab` 文件夹，先输入 `cd sensor-lab`。若按钮缺失，检查右下角的语言模式是否为 Python，以及扩展是否已启用。[VS Code 的 Python 入门指南](https://code.visualstudio.com/docs/python/python-tutorial)

## Git 与 GitHub

现在让 `21.0` 对应的代码有一个可以找回的版本。Git 在本地保存提交，GitHub 或 GitLab 托管这些提交。即使暂时离线，也可以先完成本地练习。

### 保存第一个版本

Windows 可安装 [Git for Windows](https://gitforwindows.org/)。macOS 可先运行 `git --version`，按系统提示安装命令行工具。Ubuntu 可运行 `sudo apt update` 再运行 `sudo apt install git`。安装后重开 VS Code 的终端，确认 `git --version` 输出版本号。

在刚才打开的 `sensor-lab` 文件夹里执行以下命令。把示例署名和邮箱换成自己的；如果希望隐藏个人邮箱，可以从 GitHub 的 **Settings → Emails** 复制平台提供的 noreply 地址。下面的身份设置只作用于这个练习库。

```sh
git init -b main
git config user.name "你的名字"
git config user.email "learner@example.com"
git status --short
```

新文件前面应有两个问号，即 `?? readings.py`。接着把它放入暂存区，检查这次会保存哪些行，再提交。

```sh
git add readings.py
git diff --staged
git commit -m "计算三次温度读数的平均值"
git status --short
git log -1 --oneline
```

如果差异视图占满终端，按 `q` 返回。提交后，`git status --short` 应没有输出，`git log` 会显示一个短提交编号和刚才的说明。提交编号由 Git 生成，每个人的都可能不同。

![readings.py 在工作区、暂存区、本地提交和远端之间的位置，以及每一步的检查命令](../../public/course-assets/lesson-001/git-stages.png)

可以用一次临时修改体会图中前两步：改动一个数字，保存后运行 `git diff`；运行 `git add readings.py` 后，同一处改动会出现在 `git diff --staged` 中。把数字手动改回原值并再次 `git add readings.py`，`git status --short` 应恢复为空。

### 推到远端，开一次合并请求

1. 登录自己的 GitHub 账户，选择 **New repository**，名字填 `sensor-lab`，可选 Private。创建空仓库，初始化选项中留空 README、.gitignore 和许可证。若使用 GitLab，选择 **New project → Create blank project**，同样取消初始化 README。
2. 从新仓库页面复制 **HTTPS** 克隆地址。下方第一行的示例地址需要整段替换成你复制的地址，包括使用 GitLab 时的域名。

```sh
git remote add origin https://github.com/YOUR-NAME/sensor-lab.git
git remote -v
git push -u origin main
```

核对 `git remote -v` 显示的是自己的仓库。首次推送按 Git 凭据管理器的提示在浏览器授权；若平台要求令牌，在凭据提示框输入该仓库所需的令牌。刷新仓库网页，确认 `main` 上能看到 `readings.py` 和刚才的提交说明。若提示 `remote origin already exists`，先查看现有地址，确认需要更正时运行 `git remote set-url origin 你的HTTPS地址`。

3. 在终端输入 `git switch -c docs/run-example`。用 VS Code 新建 `README.md`，写入一行“运行 readings.py，示例输出为 21.0。”并保存。在新分支上提交说明文件。

```sh
git add README.md
git commit -m "补充运行说明"
git push -u origin docs/run-example
```

4. 在 GitHub 的 **Pull requests → New pull request** 选择目标（base）`main`、来源（compare）`docs/run-example`。查看比较页上的差异，创建 Pull Request 后，在 **Files changed** 中确认只有 README 的新增行。GitLab 对应入口为 **Merge requests → New merge request**，source 和 target 选择同一对分支。
5. 在自己的练习库里合并请求，然后在本地运行下面两行。打开 `README.md`，如果主分支上也有刚添加的运行说明，就走通了一次协作流程。

```sh
git switch main
git pull --ff-only
```

如果第一次推送就遇到 `non-fast-forward`，先看远端是否已经带有 README 或别人的提交。初学时可将远端克隆到另一个空目录，把自己的源码复制到那份克隆里再提交，保留两边的内容。[GitHub 分支与拉取请求入门](https://docs.github.com/zh/get-started/using-github/hello-world) · [GitLab 合并请求文档](https://docs.gitlab.com/user/project/merge_requests/)

## Linux 环境

本节的验收目标是用 Ubuntu 的 Python 跑出同一个 `21.0`。日常在 Windows 上写代码、需要 Linux 命令行，走下面的 **WSL 2** 路线即可。需要原生设备驱动、并且愿意重启切换系统时，可以选 **双系统**。已有 Ubuntu 的同学可直接跳到“在 Ubuntu 运行项目”。

### 在 Windows 安装 WSL 2

1. 使用 Windows 11 或 Windows 10 版本 2004（内部版本 19041）及以上。按 `Win+R` 输入 `winver` 可查看版本。在开始菜单里右键 **PowerShell → 以管理员身份运行**，执行下面的安装命令，然后按提示重启。

```powershell
wsl --install -d Ubuntu
```

2. 从开始菜单打开 **Ubuntu**，等待初始化。按提示自定 Linux 用户名和密码。输入密码时终端不会回显字符，输完按回车即可。以后 `sudo` 询问的是这个密码。
3. 回到 **Windows PowerShell**，运行以下命令。列表里应有 `Ubuntu`，其 `VERSION` 列应为 `2`。若显示 `1`，先备份已有的发行版数据，再用 `wsl --set-version Ubuntu 2` 转换。若提示缺少虚拟化支持，先在任务管理器的 **性能 → CPU** 查看“虚拟化”是否已启用，再按设备厂商说明配置。

```powershell
wsl --list --verbose
wsl -d Ubuntu
```

最后一行进入 Ubuntu。提示符通常从 `PS C:\…>` 变为 `用户名@主机:…$`。下面要装软件、运行 Python 的命令都在这个 Linux 终端执行。[微软 WSL 安装说明](https://learn.microsoft.com/zh-cn/windows/wsl/install)

![左侧是 PowerShell 中的 WSL 管理命令，右侧是 Ubuntu 中的开发命令，下方给出同一文件的两种路径](../../public/course-assets/lesson-001/wsl-paths.png)

### 需要双系统时安装 Ubuntu

1. 先备份 Windows 中的重要文件并验证能从备份打开它们。若设备启用了 BitLocker 或设备加密，保存恢复密钥，按下方 Ubuntu 安装图解中的 BitLocker 说明处理加密。先在 Windows 的“磁盘管理”中确认磁盘、已有分区和可用空间，给 Ubuntu 留足安装器要求的未分配空间。
2. 下载 Ubuntu Desktop LTS 的官方 ISO，用 Ubuntu 文档推荐的写盘工具将它写到**可清空的 U 盘**。写入会覆盖该 U 盘，先核对设备名和容量。重启后从电脑的 UEFI 启动菜单选择该 U 盘，进入 **Try Ubuntu**，先测试键盘、网络和显示是否可用。
3. 启动安装器，在磁盘设置中选择**与 Windows Boot Manager 共存安装**（Install alongside）。核对目标磁盘、系统名称和空间分配后才继续。如果只看到“擦除磁盘”，或无法识别 Windows，请退出安装器回到 Windows 检查磁盘与加密状态；仍可使用上面的 WSL 路线。
4. 根据提示设置用户、完成安装、移除 U 盘并重启。分别从启动菜单进入 Ubuntu 和 Windows，确认两边都能登录。回到 Ubuntu 打开“终端”，继续下面的练习。

![Ubuntu 并行安装的空间分配页，顶部可选磁盘，下方显示原有分区和 Ubuntu 分得的空间](../../public/course-assets/lesson-001/ubuntu-alongside.png)

图中左侧是已有的 NTFS 分区，右侧是预留给 Ubuntu 的 ext4 分区。请用自己机器上的磁盘容量和系统名称核对。截图摘自 Canonical 的 [Ubuntu Desktop 安装文档](https://github.com/ubuntu/ubuntu-desktop-documentation/blob/main/docs/tutorial/install-ubuntu-desktop.md#installing-ubuntu-alongside-another-operating-system)，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可使用。

### 在 Ubuntu 运行项目

先进入自己的 Linux 主目录，安装 Python 和 Git，再创建放置练习项目的目录。WSL 与原生 Ubuntu 都可执行这一段。

```bash
cd ~
sudo apt update
sudo apt install python3 git
mkdir -p ~/projects
cd ~/projects
```

如果上一节已推送代码，在 **GitHub 或 GitLab 的仓库页面**复制 HTTPS 克隆地址，用它替换下面的示例。私有仓库可能需要在 Ubuntu 中单独完成 Git 身份验证。

```bash
git clone https://github.com/YOUR-NAME/sensor-lab.git
cd sensor-lab
pwd
ls
python3 readings.py
```

若只完成了本地练习，在 `~/projects` 下运行 `mkdir -p sensor-lab && cd sensor-lab`，用 `nano readings.py` 新建文件，粘贴 VS Code 小节的代码。按 `Ctrl+O`、回车、`Ctrl+X` 保存退出，再运行 `python3 readings.py`。两条路线都应看到 `21.0`，`pwd` 末尾应为 `/projects/sensor-lab`。Linux 区分大小写，`Readings.py` 和 `readings.py` 是两个文件名。

WSL 中的 `/mnt/c/` 对应 Windows 的 C 盘。使用 Linux 工具时，将项目放在 `~/projects`，在该目录输入 `explorer.exe .` 可从 Windows 浏览相同文件。若想沿用编辑器，在 **Windows 的 VS Code** 安装 Microsoft 的 **WSL** 扩展，从 Ubuntu 项目目录运行 `code .`。左下角应显示 `WSL: Ubuntu`；在新窗口内为 WSL 安装 Python 扩展后选择 Linux 解释器。此时编辑和运行的是刚才那份 Linux 项目。[用 VS Code 连接 WSL](https://code.visualstudio.com/docs/remote/wsl)

## AI 与 Agent

让 AI 帮你找出这个平均值函数的边界条件。普通对话适合读代码、提假设；具备文件和终端工具的 Agent 还可以在你打开的项目中修改代码、运行测试。用同一道题体验两种工作方式，就能对照它说了什么、实际改了什么。

### 先用一个输入复现问题

在含有 `readings.py` 的目录运行下面这一行。示例使用 Ubuntu 的 `python3`，Windows PowerShell 可将开头的 `python3` 换成 `py -3`。

```bash
python3 -B -c "from readings import mean_reading; print(mean_reading([]))"
```

调用栈最后一行会出现 `ZeroDivisionError: division by zero`。回到 VS Code，点击标题栏的聊天图标打开 **Chat** 面板，选择当前账号可用的助手。使用 Copilot 时可从账户菜单登录 GitHub。先用普通问答，把 `mean_reading` 函数和最后一行报错贴进去，问：“为什么三个读数时能运行，零个读数时却报错？请代入两个输入解释，先保留文件原样。”

核对它的解释：空列表的长度是 0，除数因此变成 0；而 `[0]` 的长度是 1，它是一次有效测量。我们决定用 `ValueError` 表示“缺少读数”，让调用方能区分“没测到”和“测到零”。

### 让 Agent 改动，再自己验收

1. 在 VS Code 打开 `sensor-lab` 文件夹。若已有 Git 仓库，先用 `git status --short` 查看当前改动，保存好自己的工作，再输入 `git switch -c fix/empty-readings`。从聊天界面选择可编辑**当前工作区**的本地 Agent 会话。使用团队服务时可向维护者获取登录方式；本练习只用示例读数。
2. 将下面这段任务交给它。先看计划，再允许本次练习所需的文件修改和本地测试命令。

> 只修改 readings.py，并新建 test_readings.py。给 mean_reading 增加空列表检查，遇到空列表抛出 ValueError，消息为“至少需要一个读数”。保留三个示例读数的原有输出。用标准库 unittest 分别测试 [18, 21, 24]、[0] 和 []。先告诉我准备改哪几行，再执行测试并给出实际运行结果。

![三个输入分别检查正常平均值、单个零读数和空列表，只有空列表应引发 ValueError](../../public/course-assets/lesson-001/agent-cases.png)

3. 打开改动列表逐个查看文件。`readings.py` 应保留原来的平均值公式，仅在除法前处理空列表；测试文件应真正调用该函数，并检查异常类型及消息。如果手头只有普通聊天，也能手动按下面的参考实现修改函数，保留文件底部的运行示例。

```python
def mean_reading(values):
    if not values:
        raise ValueError("至少需要一个读数")
    return sum(values) / len(values)
```

下面是一份可对照的 `test_readings.py`，与 `readings.py` 放在同一目录。最后一个用例会区分约定的 `ValueError` 和原来的除零错误。

```python
import unittest

from readings import mean_reading


class MeanReadingTests(unittest.TestCase):
    def test_three_samples(self):
        self.assertEqual(mean_reading([18, 21, 24]), 21.0)

    def test_single_zero(self):
        self.assertEqual(mean_reading([0]), 0.0)

    def test_no_samples(self):
        with self.assertRaisesRegex(ValueError, "^至少需要一个读数$"):
            mean_reading([])
```

4. 在自己的终端重新运行测试和原程序。Windows 使用 `py -3` 替换 `python3`。参数 `-B` 让这次运行跳过写入字节码缓存。

```bash
python3 -B -m unittest -v test_readings
python3 readings.py
```

验收时看两处输出：第一条应列出三个测试，末尾出现 `Ran 3 tests` 和 `OK`；第二条仍应打印 `21.0`。如果显示 `Ran 0 tests`，核对文件名、测试类是否继承 `unittest.TestCase`，以及方法名是否以 `test_` 开头。使用 Git 的同学还可以运行 `git add readings.py test_readings.py` 和 `git diff --staged`，确认只包含预期改动后，再运行 `git commit -m "为空读数定义错误并补充测试"`。[VS Code 的 Agent 使用说明](https://code.visualstudio.com/docs/agents/overview) · [审阅 Agent 修改的文件](https://code.visualstudio.com/docs/agents/run/review-code-edits)

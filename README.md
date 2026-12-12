# FPS 刀具检视图鉴

**当前版本 / Current version: `v1.9.0`** · **[在线试玩 / Play online](https://tb20171017-bit.github.io/fps-inspect-atlas/)** · [更新记录 / Changelog](./CHANGELOG.md) · [提交历史 / Commits](https://github.com/tb20171017-bit/fps-inspect-atlas/commits/main/)

## 项目简介

这是一个非官方的 **CS2 刀具检视图鉴**，在浏览器里查看 22 款刀型的切刀和检视动作。可以自由环视、收藏刀型，也可以比较同一把刀的检视变体，或按同一秒数看两把刀的切刀动作。无需安装，单文件可离线使用。

![检视动作目录：蝴蝶刀三段动作与变体 2 的三个姿态](./docs/assets/interactive-preview.jpg)

图为交互图鉴的实际界面，不是游戏录屏。「检视动作目录」可按中英文名称、动作名和时长查找 22 款刀的 42 段检视动作。

本包只含 CS2；22 款刀型、检视与出刀数据沿用实机骨骼采样。交互预览使用中性场景，不含游戏场景全景或外观图集。

## 快速体验

- **项目主页**：直接进入 [在线试玩](https://tb20171017-bit.github.io/fps-inspect-atlas/)，无需安装或下载；也可在解压后打开 [docs/index.html](./docs/index.html)。主页的「打开交互图鉴」会进入专用试玩页面。
- **独立图鉴**：下载 [demo/index.html](./docs/demo/index.html)，双击即可使用核心检视和对比功能；打开后左上角显示版本号。浏览器里的 GitHub 源文件页面不是可玩的预览。参考视频是可选链接，可能需要联网。
- **切刀对比**：在「切刀对比」里为 A、B 各选一把刀和动作。试试 A 标准流浪者匕首、B 标准弯刀，把进度拖到约 1.8 秒：较短的弯刀停在末帧，流浪者匕首显示的是约 1.8 秒时的动作。在「复制此对比」里可以分享两把刀、各自的动作和当前秒数；打开链接会停在同一位置。这里看的是图鉴动画，不是实机录像。
- **检视动作目录**：在检视图鉴顶部打开「检视动作目录」。例如搜「蝴蝶刀」，可看到标准检视与两段变体。点一条动作看 25%、50%、75% 的姿态；点姿态就停在对应秒数，也可选两段直接打开同秒 A/B。
- **切刀时长总览**：在图鉴点「切刀时长总览」，用同一秒数刻度查看 22 款刀的 29 段标准与变体动作。可按名称或时长排序，搜索后把两段分别选作 A 和 B，直接打开暂停的对比。时长包含收刀段，不是实机测速。
- **动作分解**：在「切刀对比」打开「动作分解」，把同一条时间轴上的多个姿态并排摊开。点任意一组，主画面会停在对应秒数。较短的动作到头后仍显示末帧。分镜来自当前图鉴，不是实机录屏。
- **区间循环与微调**：在切刀对比的进度条下展开「区间循环与微调」。拖到两处并分别点「设为起点」「设为终点」，然后点「循环此区间」。需要精看时可暂停，并用 ±1/60 秒按钮微调。
- **对比收藏板**：在检视 A/B 或切刀对比中，停在想保存的地方，打开「对比收藏板」并点「收藏当前对比」。最多保留 12 组，仅保存在当前浏览器。打开收藏会暂停在原位；切刀区间标记也会恢复，不会自动播放。
- **检视对比**：选 CS2 的「蝴蝶刀」，点「并排对比」，再给 B 选择「变体 2」。点进度条下方的「50%」快捷按钮，A 显示 2.05 秒，B 显示 2.25 秒；互换 A/B 后进度不变，选回相同动作后合并画面。点击「按实际秒数」则让两边从同一时刻取样，先结束的一边留在末帧；点 A/B 时长条可直接跳到对应末帧。再次点击切回按进度对比。

## 本地预览

可直接打开主页，或在仓库根目录启动仅本机可见的静态服务器：

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

然后访问 `http://127.0.0.1:8000/`。刀型收藏和对比收藏都只存在当前浏览器；本地单文件和托管站点不互通。浏览器禁止本地存储时，对比收藏仅在本次打开期间有效。

## 版本维护

`docs/demo/index.html` 始终是经验证的当前单文件。新版本只替换它，并同步更新版本号、`docs/assets/release.js` 和 [CHANGELOG.md](./CHANGELOG.md)。验证主页和独立入口后再提交；历史留在 Git，不另存旧版目录。见[更新步骤](./RELEASE.md)。

## 说明

项目原创代码和文档采用 [MIT 许可证](./LICENSE)。CS2 游戏素材、截图里的游戏画面及商标不在 MIT 范围内，详见[许可范围](./LICENSE-SCOPE.md)。

## English

The **interactive CS2 edition** contains **22 knife types**. The downloaded viewer shows its version in the upper-left corner, even offline. Rotate the view, trigger equip and inspect animations, save favorites, and compare two clips side by side. Valorant is not included. This edition uses a neutral scene without the original panorama or catalog thumbnails.

[Play online](https://tb20171017-bit.github.io/fps-inspect-atlas/) without downloading, or open [`docs/index.html`](./docs/index.html) after extracting the repository. You can also open [`docs/demo/index.html`](./docs/demo/index.html) directly for offline use. For a quick A/B test, pick the Butterfly Knife and compare its standard inspect with Variant 2. Use the 25%, 50%, and 75% buttons for quick comparisons. At 50%, the two actions are at 2.05 s and 2.25 s respectively.

**Inspect action catalog:** Open 检视动作目录 to browse 42 inspect animations across 22 knives. Search in Chinese or English, sort by clip duration, or filter out the standard clips. Each result shows poses at 25%, 50%, and 75%; select a pose to open the viewer paused there, or pick any two actions for elapsed-time A/B. These are atlas poses, not gameplay footage.

**Comparison board:** Pause an Inspect A/B or Equip comparison, open 对比收藏板, then select 收藏当前对比 (Save current comparison). Reopen any of up to 12 saved pairs at its exact paused position, with its selected actions, clock mode and any equip interval marks. The board is stored locally in this browser, never uploaded.

**Compare inspect timings:** In a side-by-side inspect comparison, toggle 按实际秒数 (Elapsed seconds) to sample both clips at the same time. The shorter clip holds its final pose. Click either duration bar to jump to that clip’s ending. Toggle off to return to normalized progress.

**Compare equip timings:** Open 切刀对比 (Equip comparison) and select a knife and action for each side. Both animations run on the same elapsed-seconds clock; the shorter animation holds its last pose. Use 复制此对比 (Copy this comparison) to share the two selected knives, their actions and the current time. The link opens paused. [Try the 1.80 s example](https://tb20171017-bit.github.io/fps-inspect-atlas/play.html#e1=nomad,0,falchion,0,1800). This mode shows atlas animations, not gameplay footage.

**Equip duration overview:** Open 切刀时长总览 to browse 29 included animations for all 22 knives against one seconds scale. Sort by duration or name, or search and pick two animations to open a paused A/B comparison. These atlas durations include stow and are not gameplay timings.

**Equip storyboard:** Open 动作分解 in equip comparison to see paired poses sampled on the same elapsed-time scale. Select a pair to pause at that time. The shorter clip keeps its final pose. The thumbnails are rendered by the atlas, not taken from gameplay.

**Loop a section:** Expand 区间循环与微调 (Loop and nudge) under the shared timeline. Mark the current time as a start or end, then loop only that interval. Pause and nudge the shared position by 1/60 s in either direction.

This is an unofficial, non-commercial fan project. Its screenshot shows the interactive browser viewer, not a game recording. Game assets and trademarks belong to their respective rights holders.

Original project code and documentation are available under the [MIT License](./LICENSE). Third-party game assets, game imagery, and trademarks are excluded; see [License scope](./LICENSE-SCOPE.md).

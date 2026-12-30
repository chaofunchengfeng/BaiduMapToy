# 百度地图工具 · 扩展商店发布资料

**语言**简体中文

**商店页面
**[Chrome 应用商店](https://chromewebstore.google.com/detail/aadnioialfjgabclcmkcgdplnhkhmkgh) · [Microsoft Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/encphpgekjhphpenkoicchghjaeiiodg)

[项目仓库](https://github.com/chaofunchengfeng/BaiduMapToy) · [问题反馈](https://github.com/chaofunchengfeng/BaiduMapToy/issues) · [隐私政策](#隐私政策)

## 商店页面文案

**名称**百度地图工具

**简短描述**（与[当前安装包](../_locales/zh_CN/messages.json)一致）

~~~text
查看百度地图全景（街景）后，自动在地图标注全景位置。
另有 显示全景拍摄日期、经纬度坐标拾取、坐标反查（支持GCJ02、WGS84、BD09、BD09MC等多种坐标系）等功能。
~~~

**Edge 商店搜索词（每行一项）**

~~~text
百度地图
街景标记
全景拍摄日期
地图标注
经纬度拾取
坐标反查
坐标转换
~~~

**详细介绍**

~~~text
沿街查看店铺、路口或建筑时，怎样知道哪些地方已经看过？在百度地图打开全景（街景），百度地图工具会自动标记你查看过的位置。回到地图，就能根据标记找到看过的路段，继续查看遗漏的地方。

• 查看全景时，如果百度地图提供了拍摄日期，日期会显示在全景画面中。还可以开启“全景地图自动展开左侧图区”，方便对照周边道路。
• 在地图上右键选择“标记此点”，保存当前位置。搜索地点后，选择“标记搜索列表”，一次标记当前列表中的多个地点。
• 右键选择“经纬度 查看/反查”，即可查看同一点的 GCJ02、WGS84、BD09 和 BD09MC 坐标。在对应一行输入坐标并点击“反查”，地图会跳转到该位置。
• 点击扩展图标，预览并调整标记的形状、颜色和大小。点击“以上述设置更新已有记录”，即可统一已有标记的样式。
• 用“数据导出”备份标记和设置，用“数据导入”恢复备份。导入会覆盖对应的本地数据，请先备份。

支持 map.baidu.com、maps.baidu.com 和 ditu.baidu.com。在同一浏览器配置中，三个入口共用标记和设置。记录保存在浏览器本地，点击“清除全部记录”即可删除已保存的标记。
~~~

## 开发者后台填写说明

**单一用途**在百度地图网页版记录和定位查看过的全景位置及用户选定的地点，方便在地图上回看和管理标记。

| 权限或配置                    | 用途                                                                                                      |
|--------------------------|---------------------------------------------------------------------------------------------------------|
| `activeTab`              | 用户打开扩展弹窗并更新已有记录、清除记录或导入数据时，检查当前标签页地址，仅在受支持的百度地图页面刷新标记。                                                  |
| `scripting`              | 在百度地图页面运行随扩展打包的脚本，读取全景位置和拍摄日期、绘制标记、归正地图视角，并按设置展开全景小地图。                                                  |
| `storage`                | 在浏览器本地保存标记点、全景编号、标记样式和全景小地图设置，供下次打开地图时使用。                                                               |
| `downloads`              | 用户点击“数据导出”后，将标记和设置生成本地备份文件，通过浏览器下载。扩展不查询下载历史。                                                           |
| 网站访问权限及内容脚本              | 仅匹配 map.baidu.com、maps.baidu.com 和 ditu.baidu.com 的 HTTPS 页面。三个入口提供相同地图功能，需要在页面加载时添加右键菜单，并在切换全景时自动标记位置。 |
| `externally_connectable` | 允许上述三个地图页面中的右键菜单脚本向扩展后台发送选中的点或搜索结果，由后台保存并绘制标记。                                                          |

**是否使用远程代码**否。扩展脚本及坐标转换库 [gcoord](../js/gcoord.global.prod.js)
随安装包提供。扩展调用百度地图网页已有的地图对象和菜单接口，不从开发者服务器下载执行代码。

**权限复核（供发布者参考）**
当前三个域名的[网站访问权限](https://developer.chrome.com/docs/extensions/reference/api/tabs#permissions)已允许读取匹配标签页的地址，
`activeTab`
可能重复。建议在测试包中移除该权限，验证弹窗刷新功能后再确定最终权限清单。后台说明应与最终包一致。参见 [Chrome 隐私披露说明](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy)。

## 隐私政策

本政策适用于“百度地图工具”扩展。

**访问和使用**
扩展根据标签页地址判断是否为支持的百度地图页面，并识别全景切换。查看全景时，扩展自动记录地图上的全景坐标及可用的全景编号，并在页面提供拍摄日期时显示日期。选择“标记此点”或“标记搜索列表”后，扩展保存地图页面提供的地点数据。坐标反查使用你输入的坐标定位地图。扩展不主动请求设备定位权限。

**存储和删除**标记和偏好设置保存在当前浏览器配置的扩展本地存储中。点击“清除全部记录”可删除标记，偏好设置会保留。卸载扩展会清除其本地存储。手动导出的备份包含地点和设置，需自行保管或删除。导入备份会覆盖对应的本地数据。

**数据流向**
扩展在百度地图页面中读取地点信息，将标记坐标和样式交给页面绘制，并调用地图功能定位地点。页面脚本可访问用于显示的内容。加载地图、搜索及浏览全景时，百度地图会按其服务方式处理相关请求。扩展不向开发者服务器上传标记、搜索结果或设置，不出售用户数据，也不将这些数据用于广告或统计跟踪。

**联系方式**如有隐私问题，请通过[项目反馈页](https://github.com/chaofunchengfeng/BaiduMapToy/issues)
联系开发者。反馈内容可能公开，请勿附上私人坐标或备份文件。

## 上传前检查

1.

公开本文件后，在未登录状态下验证下方地址能直接定位到隐私政策，再填入商店后台。若已有独立政策页，请同步更新其内容并使用该页地址。参见 [Chrome 隐私政策要求](https://developer.chrome.com/docs/webstore/program-policies/privacy)
和 [Edge 提交指南](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension)。

`https://github.com/chaofunchengfeng/BaiduMapToy/blob/main/docs/STORE.md#隐私政策`

2. 核对 [manifest.json](../manifest.json) 版本、权限和三个域名。发布 ZIP 根目录应包含清单、`_locales/`、`css/`、`html/`、
   `images/`、`js/`、`Third_Party_Licenses/` 和 `LICENSE`。不要打包开发目录、依赖目录或本文件。
3. 用测试配置验证上面的审核步骤。右键标记通过下方两个商店 ID 发送消息，临时加载时若 ID 不匹配，标记可能无法保存。
4. 核对[扩展图标](../images/icon-128.png)和商店截图，建议展示全景标记、坐标反查和弹窗设置。截图避免包含私人地点。分别在两个已有商店条目中提交更新。

## 商店身份核对

| 商店                 | 扩展 ID                              |
|--------------------|------------------------------------|
| Chrome 应用商店        | `aadnioialfjgabclcmkcgdplnhkhmkgh` |
| Microsoft Edge 加载项 | `encphpgekjhphpenkoicchghjaeiiodg` |

[清单](../manifest.json)中的 `key` 是 Chrome 商店公钥，本地加载时对应上表中的 Chrome
ID。两个商店的消息目标见 [content-script.js](../js/content-script.js)。

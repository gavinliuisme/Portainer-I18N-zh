// ==UserScript==
// @name         Portainer 汉化
// @namespace    https://github.com/gavinliuisme/Portainer-I18N-zh
// @version      3.7.2
// @description  Portainer CE/BE 界面中文汉化：内置词库 + 正则动态匹配，未翻译文本可收集补译（自定义词条 / 通配符 / XPath 忽略，本地持久化），document-start 注入、绘制前同步替换，无英文闪烁。
// @author       bygavin
// @match        http://*:9000/*
// @match        https://*:9000/*
// @match        http://*:9443/*
// @match        https://*:9443/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        unsafeWindow
// @noframes
// @license      MIT；词库部分 Apache License 2.0（见下）
// @homepageURL  https://greasyfork.org/zh-CN/scripts/610268
// ==/UserScript==

// ---------------------------------------------------------------------------
// 词库来源与许可声明 (Attribution & Licensing)
// 内置词库提取自 https://github.com/eysp/portainer-ce
// （commit d106013464，Apache License 2.0），已作提取与清洗修改，
// 该部分内容遵循 Apache License 2.0（全文副本见仓库 LICENSE.eysp-portainer-ce.txt）。
// 本脚本其余代码以 MIT 许可发布（全文见仓库 LICENSE）。
// ---------------------------------------------------------------------------


(function () {
  'use strict';

  const DICT = {"). When using a Git repository URL, build contexts can be specified as in the":"）使用 Git 仓库 URL 时，可按如下方式指定构建上下文：",", the stack.env file is auto created from what you set below.":"，stack.env 文件会根据你下方的设置自动生成。",", the stack.env file must already reside in the Git repo.":"，stack.env 文件必须已存在于 Git 仓库中。",". If not specified, will use the default":". 若未指定，将使用默认值",". The environment variable values set below will be used as substitutions in the compose file. Note that you may also reference a stack.env file in your compose file. A stack.env file contains the environment variables and their values (e.g. TAG=v1.5).":". 以下设置的环境变量值将在 Compose 文件中用作替换值。请注意，你也可以在 Compose 文件中引用 stack.env 文件。stack.env 文件包含环境变量及其对应值（例如 TAG=v1.5）。",". You can find more information about how to connect to an insecure registry":"。您可以找到有关如何连接非安全注册表的更多信息","1 day":"1 天","1 hour":"1 小时","1 month":"1 个月","1 week":"1 周","1 year":"1 年","10 seconds":"10 秒","10.0.0.10:5000 or myregistry.domain.tld":"例如 10.0.0.10:5000 或 myregistry.domain.tld","10s":"10秒","1min":"1分钟","1s":"1秒","24 hours":"24 小时","2min":"2分钟","30 days":"30 天","30 minutes":"30 分钟","30 seconds":"30 秒","30s":"30秒","3s":"3秒","4 hours":"4 小时","5 minutes":"5 分钟","5 seconds":"5 秒","5min":"5分钟","5s":"5秒","6 months":"6 个月","60s":"60秒","7 days":"7 天","8 hours":"8 小时","A container with the same name already exists. Portainer can automatically remove it and re-create one. Do you want to replace it?":"已存在同名容器。Portainer 可以自动删除旧容器并重新创建一个。您要替换它吗？","A data entry with a .dockercfg key is required.":"必须提供带有 .dockercfg 键的数据条目。","A data entry with a .dockerconfigjson key. is required.":"必须提供带有 .dockerconfigjson 键的数据条目。","A data entry with a username or password key is required.":"必须提供带有用户名或密码键的数据条目。","A descriptive name helps identify the update or roll back schedule when you have more than one":"描述性名称有助于在有多个计划时识别更新或回滚计划","A name must be specified in one of the following formats":"名称必须使用以下格式之一指定：","A name must be specified in one of the following formats:":"必须使用以下格式之一指定名称：","A namespace with the same name already exists.":"已存在同名的 namespace.","A new version is available":"有新版本可用","A registry with the same name already exists.":"已存在同名的镜像仓库。","A resource quota is set on this namespace, you must specify resource reservations. Resource reservations are applied per instance of the application. Maximums":"在此namespace上设置了资源配额，您必须指定资源预留。 每个应用程序实例都应用资源预留。 最大值继承自namespace配额。","A template with the same name already exists":"具有相同名称的模板已存在","About":"关于","About de-associating":"关于解除关联","About disassociating":"关于解除关联","About statistics":"关于实时统计","Access":"访问控制","access":"访问","Access control":"访问控制","Access control applied on a container created using a template is also applied on each volume associated to the container.":"应用在使用模板创建的容器上的访问控制也适用于与该容器相关联的每个卷。","Access control applied on a service is also applied on each container of that service.":"应用在服务上的访问控制也适用于该服务的每个容器。","Access control applied on a stack is also applied on each resource in the stack.":"应用在堆栈上的访问控制也适用于堆栈中的每个资源。","Access control on this resource is inherited from the following":"此资源的访问控制继承自以下容器：","Access control on this resource is inherited from the following container":"这个资源的访问控制从以下容器继承：","Access control on this resource is inherited from the following service":"此资源的访问控制继承自以下服务：","Access control on this resource is inherited from the following stack":"此资源的访问控制继承自以下堆栈：","Access control on this resource is inherited from the following stack:":"此资源的访问控制继承自以下堆栈：","Access control successfully updated":"访问控制更新成功","Access management":"访问管理","Access Origin":"权限来源","Access origin":"访问源","Access successfully created":"已成功创建访问权限","Access successfully removed":"访问移除成功","Access successfully updated":"访问更新成功","Access tagged as":"标记为以下类别的访问权限","Access token":"访问令牌 (Access token)","Access token URL":"访问token URL","Access token(s) removed":"访问令牌已删除","Access tokens":"访问令牌","Accessing the application":"访问应用程序","Account that will be used to search for users.":"将用于搜索用户的账户。","Action":"操作","Action taken on failure to start after update.":"更新后无法启动时采取的措施。","Actions":"操作","Active":"活跃","Active Stacks":"活动堆栈","Active stacks":"活动堆栈","Activity":"操作日志","Activity Logs":"活动日志","AD authentication":"AD 认证","AD configuration":"AD 配置","AD Connectivity Security":"AD 连接安全性","AD Controller":"AD 控制器","Add":"添加","add a config":"添加配置","Add a config":"添加一个配置：","Add a new tag":"添加新标签","Add a new team":"添加新团队","Add a new user":"添加新用户","add a secret":"添加secret","Add a secret":"添加一个秘钥","Add access token":"添加访问令牌","add additional entry":"添加额外的条目","add additional name":"添加额外名称","Add additional server":"添加备用服务器","Add all users":"添加全部用户","Add an environment variable":"添加环境变量","add annotation":"添加注释","add another entry":"添加另一个条目","add another group":"添加另一个组","Add application with form":"用表格添加申请","Add button is disabled unless a driver other than none or default is selected. Options are specific to the selected driver, refer to the driver documentation.":"? '仅当选择了除 none 或默认以外的驱动时，添加按钮才可用。具体选项因所选驱动而异，请参阅驱动文档。'","add config":"添加配置","Add config":"添加配置","add configuration":"添加配置","Add container":"添加容器","add container label":"添加容器标签","Add Custom Template":"添加自定义模板","Add device":"添加设备映射","add device":"添加设备","Add driver option":"添加驱动选项","add driver option":"添加驱动选项","Add environment":"添加环境","add environment variable":"添加环境变量","Add Environments":"添加环境","Add environments":"添加环境","Add excluded IP":"添加排除的 IP","add excluded IP":"添加排除的IP","add extra network":"添加额外网络","Add file":"添加文件","add file":"添加文件","Add filter":"添加过滤器","Add GPU":"添加 GPU","Add group":"添加分组","Add group search configuration":"添加组搜索配置","add group search configuration":"添加群组搜索配置","Add Helm repository":"添加 Helm 仓库","add host entry":"添加主机条目","add hostname":"添加主机名","Add item":"添加条目","Add label":"添加标签","add label":"添加标签","add logging driver option":"添加日志驱动程序选项","Add namespace with form":"用表单添加 namespace","Add network":"添加网络","Add new":"新建","add persisted folder":"添加持久化文件夹","Add registry":"添加仓库","add rule":"添加规则","add secret":"添加秘钥","Add secret":"添加 secret","Add security-opt":"添加安全选项","Add service":"添加服务","add service label":"添加服务标签","Add stack":"添加堆栈","Add sysctl":"添加内核参数","add sysctl":"添加sysctl","add team mapping":"添加团队映射","Add template":"添加模板","Add to team(s)":"加入团队","Add update & rollback schedule":"添加更新与回滚计划","Add user search configuration":"添加用户搜索配置","add user search configuration":"添加用户搜索配置","Add value":"添加value","Add volume":"添加存储卷","Adding a Helm repository here makes it available only in your Portainer":"在此处添加 Helm 仓库仅在您的 Portainer 用户账户中可用。来自这些仓库的 Helm chart（连同全局设置的 Helm 仓库）将显示在“从代码创建”界面中。","Adding a Helm repository here makes it available only in your Portainer user account. The Helm charts from these repositories (along with the globally set Helm repository) are shown in the 'Create from Code' screen.":"在此处添加 Helm 仓库后，该仓库仅在你的 Portainer 用户账户中可用。这些仓库中的 Helm 图表（以及全局设置的 Helm 仓库）会显示在“从代码创建”界面中。","Adding access token...":"正在添加访问令牌...","Adding user access will require the affected user(s) to logout and login for the changes to be taken into account.":"添加用户访问权限将要求受影响的用户注销并登录，以便考虑更改。","Additional paths":"附加路径","Address":"地址","Administration":"平台管理","administrator":"管理员","Administrator":"系统管理员","Administrators":"管理员","Administrators have access to Portainer settings management as well as full control over all defined environments and their resources.":"管理员可以访问Portainer设置管理，并完全控制所有已定义的环境及其资源。","Advanced configuration":"高级配置","Advanced container settings":"高级容器设置","Advanced deployment":"高级部署","Advanced mode":"高级模式","Advanced settings":"高级设置","After restoring has completed, please log in as a user that was known by the Portainer that was restored.":"恢复完成后，请使用原备份中已配置的用户账户登录。","Age":"添加时间","Agent":"代理","Agent image is required":"Agent 镜像是必填项","All":"全部","all":"全部","All logs":"所有日志","All selected options have been cleared.":"已清除所有选中的选项。","All the nodes in the cluster will reboot during the process. Do you want to reboot the Storidge cluster?":"在此过程中，集群中的所有节点都将重新启动。 是否要重新启动 Storridge 集群？","All the nodes in the cluster will shutdown. Do you want to shutdown the Storidge cluster?":"集群中的所有节点都将关闭。 您要关闭存储集群吗？","All users successfully added":"已成功添加所有用户","All users successfully removed":"已成功移除所有用户","Allow MAC configuration or state changes. Implemented for the Smack LSM.":"允许 MAC 配置或状态更改 (针对 Smack LSM 实现)。","Allow per environment override":"允许按环境覆盖","Allow self-signed certificates":"允许自签名证书","Allow specifying of a manifest via a URL":"允许通过 URL 指定 Manifest (清单)","Allow stacks functionality with Kubernetes environments":"在 Kubernetes 环境中允许使用栈 (Stacks) 功能","Allow the collection of anonymous statistics":"允许收集匿名统计信息","Allow users to use external load balancer":"允许用户使用外部负载均衡器","Allow users to use this ingress":"允许用户使用此入口","Allow weak passwords?":"允许弱密码？","Allow web editor and custom template use":"允许使用 Web 编辑器和自定义模板","Allowed Groups (optional)":"允许的组（可选）","Allows overriding of deployment options in the Cluster setup screen of each environment":"允许在每个环境的集群设置界面中覆盖此部署选项","Allows you to add an additional LDAP server.":"允许您添加额外的 LDAP 服务器。","Allows you to create an environment that can be registered with an Edge agent. The Edge agent will initiate the communications with the Portainer instance. All":"允许您创建可以向 Edge 代理注册的环境。 Edge 代理将启动与 Portainer 实例的通信。 全部","Allows you to display users from your LDAP server.":"允许您显示来自 LDAP 服务器的用户。","already used by another container running in this environment":"已被在此环境中运行的另一个容器使用","Alt+F - Persistent search":"Alt+F - 持续搜索：","Alt+G - Jump to line":"Alt+G - 跳转到行","Always":"总是 (Always)","Always apply manifest":"始终应用 Manifest","Always pull the image":"始终重新拉取镜像","Amazon elastic container registry":"Amazon 弹性容器注册表 (ECR)","An administrator has changed your password requirements":"管理员已更改您的密码要求，","An error occured during apps initialization.":"应用初始化期间发生错误。","An error occured during environment snapshot":"环境快照期间发生错误","An error occured during logout":"注销时发生错误","An error occured during network creation":"网络创建过程中发生错误","An error occured during volume creation":"创建存储卷时出错","An error occurred during build":"构建过程中发生错误","An error occurred during network creation":"创建网络时发生错误","An error occurred during volume creation":"创建卷时发生错误","An instance of this application will reserve this amount of memory. If the instance memory usage exceeds the reservation, it might be subject to OOM.":"此应用程序的实例将保留此内存量。 如果实例内存使用量超过预留，则可能会出现OOM。","An isolated network has no inbound or outbound communications.":"隔离网络无法进行入站或出站通信。","and only supports":"连接到 Podman，并且仅官方支持在","and select a logging driver in the &quot;Command & logging&quot":"并在“命令与日志”面板中选择日志驱动。","and the port configuration below.":"和端口配置访问它。","Annotations":"注释","Anonymous mode":"匿名模式","Any":"任意","Any changes to this application will be overriden and may cause a service interruption. Do you wish to continue?":"对此应用程序的任何更改都将被覆盖，并可能导致服务中断。你想继续吗？","Any changes to this application will be overriden by the definition in git and may cause a service interruption. Do you wish to continue?":"对该应用程序的任何更改都将被git中的定义覆盖，并可能导致服务中断。你想继续吗？","Any changes to this stack made locally in Portainer will be overridden by the definition in git and may cause a service interruption. Do you wish to continue":"在Portainer中本地对此堆栈所做的任何更改都将被git中的定义覆盖，并可能导致服务中断。你想继续吗","Any changes to this stack made locally in Portainer will be overriden by the definition in git and may cause service interruption.":"在 Portainer 本地对此堆栈进行的任何更改都将被 git 中的定义覆盖，并可能导致服务中断。","Any changes to this stack or application made locally in Portainer will be overridden, which may cause service interruption. Do you wish to continue?":"在 Portainer 本地对此堆栈或应用所做的任何更改都将被覆盖，这可能会导致服务中断。您要继续吗？","Any changes to this stack or application that have been made locally via Portainer or directly in the cluster will be overwritten by the git repository content, which may cause service interruption.":"通过 Portainer 本地或直接在集群中对该堆栈或应用程序做出的任何更改，都将被 Git 仓库中的内容覆盖，这可能会导致服务中断。","Any Portainer user that has access to this registry will be able to use the Registry Manager features against the content of any Feed in the ProGet registry that the ProGet":"任何拥有此镜像仓库访问权限的 Portainer 用户，都可以针对该 ProGet 用户有权访问的 ProGet 仓库中任何 Feed 的内容使用镜像仓库管理功能。","Any Portainer user that has access to this registry will be able to use the Registry Manager features against the content of any Feed in the ProGet registry that the ProGet user has access to.":"任何有权访问此注册表的 Portainer 用户，都能够针对 ProGet 用户有权访问的 ProGet 注册表中任意 Feed 的内容，使用注册表管理器功能。","App Delivery":"应用交付","App Templates":"应用模板 (App Templates)","App version":"App 版本","Application":"应用","Application console":"应用控制台","Application details":"应用详情","Application ID":"客户端 ID","Application ID is required":"客户端 ID是必填项","Application key":"客户端secret","Application list":"应用列表","Application settings":"应用设置","Application settings updated":"应用设置已更新","Application successfully deployed":"应用程序已成功部署","Application successfully redeployed":"已成功重新部署应用程序","Application successfully removed":"应用程序已成功删除","Application successfully rolled back":"应用程序已成功回滚","Application successfully updated":"应用程序已成功更新","Application templates list":"应用模板列表","Application Type":"应用程序类型","Application will be deployed as a DaemonSet with an instance on each node of the cluster":"应用程序将部署为 DaemonSet，在集群的每个节点上都有一个实例","Application will be deployed as a Deployment with a shared storage access":"应用程序将部署为具有共享存储访问权限的部署","Application will be deployed as a StatefulSet with each instantiating their own data":"应用程序将作为 StatefulSet 部署，每个应用程序实例化自己的数据","Applications":"应用","Apply":"应用","Apply changes":"应用更改","Apply Changes":"应用更改","are inherited from the group access. They cannot be removed or modified at the environment level but they can be overridden.":"这些权限继承自群组访问设置。无法在环境级别移除或修改它们，但可以对其进行覆盖。","are installed on your hosts.":"已安装在您的主机上。","are overriding the group":"的访问权限正在覆盖组访问权限。","Are you sure ?":"你确定吗 ？","Are you sure that you want to delete this template?":"是否确实要删除此模板？","Are you sure that you want to remove the selected stack(s) ? This will remove all the applications associated to the stack(s).":"您确定要删除选定的堆栈吗？ 这将删除与堆栈关联的所有应用程序。","Are you sure you want to add the selected environment(s) to this group?":"确定要将选中的环境添加到该分组吗？","Are you sure you want to delete this template?":"!(await confirmDelete('确定要删除此模板吗？'))","Are you sure you want to remove the selected environment(s) from this group?":"确定要从该分组中移除选中的环境吗？","Are you sure you want to remove the selected notifications?":"确定要删除所选通知吗？","Are you sure you want to remove the selected teams?":"确定要删除选中的团队吗？","Are you sure you want to remove these schedules?":"确定要移除这些计划吗？","Are you sure you want to rollback?":"您确定要回滚吗？","Are you sure you want to stop this stack?":"您确定要停止此堆栈吗？","Are you sure you want to unauthorized the selected users or teams?":"您确定要取消选中用户或团队的授权吗？","Are you sure?":"您确定吗？","Arguments passed to command in container.":"在容器中传递给命令的参数。","as well as a list of the running processes inside this container.":"以及该容器内正在运行的进程列表。","As you are a member of multiple teams, you can select which teams(s) will be able to manage this resource.":"由于您是多个团队的成员，您可以选择哪些团队将能够管理这个资源。","Asc":"升序","Assign admin rights to group(s)":"分配管理员权限给组","Associate":"关联","Associate any environment matching all of the selected tags":"关联与所有选定标记匹配的任何环境","Associate any environment matching at least one of the selected tags":"关联与至少一个选定标记匹配的任何环境","Associate environments":"关联环境","Associate environments to this group by clicking the add button below.":"点击下方的添加按钮将环境关联到此分组。","Associate to this environment":"关联到此环境","associated":"相关","Associated environments":"关联环境","Association in progress...":"正在关联...","At least a single limit must be set for the quota to be valid.":"必须至少设置一个限制才能使配额有效。","At least one group is required":"至少需要一个分组","At least one group must have endpoints":"至少一个分组必须有环境(Endpoints)","At least one node must be selected.":"必须至少选择一个节点。","At least one port binding is required":"至少需要一个端口绑定","At least one published port must be defined.":"必须至少定义一个已发布的端口。","attach":"附加","Attach":"附加","Attach Console":"附加控制台","Attach to Container":"附加到容器","Attachable":"可附加","attached":"附加","Attaching...":"附加中...","Auth Style":"认证方式","Auth Style specifies how the endpoint wants the client ID & client secret sent.":"认证方式指定端点希望如何发送客户端 ID 和客户端密钥。","auth_ad":"AD 认证","auth_internal":"内部认证机制","auth_ldap":"LDAP 认证","auth_oauth":"OAuth 认证","Authentication":"身份验证","Authentication Events":"身份验证事件","Authentication in progress...":"正在认证...","Authentication key":"认证密钥 (Authentication key)","Authentication Key is required":"认证密钥是必填项","Authentication logs":"身份验证日志","Authentication method":"身份认证方法","Authentication settings":"身份认证","Authentication settings updated":"身份验证设置已更新","Author":"作者","Authorization URL":"授权 URL","Authorized teams":"已授权团队","Authorized users":"已授权用户","Auto":"自动","Auto Detect":"自动检测","Auto onboarding":"自动纳管引导","Auto refresh":"自动刷新","Auto remove":"自动删除 (Auto remove)","Auto update":"自动更新","Auto-populate team admins":"自动填充团队管理员","Auto-refresh":"自动刷新","Auto-refresh logs":"自动刷新日志","Auto-scaling":"自动缩放","Automatic team membership":"自动团队成员资格","Automatic team membership synchronizes the team membership based on a custom claim in the token from the OAuth provider.":"自动团队成员资格根据来自 OAuth 提供程序的token中的自定义声明同步团队成员资格.","Automatic user provisioning":"自动创建用户","Automatically associate environments via tags":"通过标签自动关联环境","Automatically remove non-persistent volumes":"自动删除非持久化数据卷","autoUpdate":"自动更新","Availability":"利用率","available":"可用的","Available environments":"可用环境","Available storage options":"可用的存储选项","AWS Access Key":"AWS 访问密钥 (Access Key)","AWS guide":"AWS 官方指引","AWS Secret Access Key":"AWS 秘密访问密钥 (Secret Access Key)","Azure configuration":"Azure 配置","Azure container registry":"Azure 容器注册表 (ACR)","Azure registry details":"Azure 容器注册表信息","Azure settings":"Azure 设置","Back":"上一步","Back up Portainer":"备份 Portainer","Backup configuration":"备份配置","Backup successfully downloaded":"备份已成功下载","backup_file":"下载备份文件","backup_s3":"定义cron计划","Bandwidth available":"可用带宽","Banner details":"横幅详情","Base DN":"基础 DN","Base URL":"基础 URL","Basic configuration":"基本配置","BE allows entry of notes in Add/Edit application.":"BE 允许在添加/编辑应用时输入备注。","BE allows entry of notes in Add/Edit application. Using this will enforce entry of a note in Add/Edit application (and prevent complete clearing of it in Application details).":"后端（BE）允许在添加/编辑应用程序时输入备注。启用此功能将强制在添加/编辑应用程序界面中输入备注（并防止在应用程序详情中完全清空备注）。","Beta feature - currently limited to standalone Linux edge devices.":"Beta 阶段功能 - 目前仅限于独立 Linux 边缘设备。","Bind":"绑定","Bind a socket to internet domain privileged ports (port numbers less than 1024).":"绑定网络特权端口 (小于 1024 的端口号)。","blog post":"博客文章","bottom":"支持的格式示例： 1h, 5m, 10s, 1000ms, 15us, 60ns.","box":"容器状态","branch.":"分支。","Browse":"浏览","browse":"浏览","btn btn-primary btn-sm":"浏览","Bucket name":"Bucket 名称","Build":"构建","Build a new image":"构建新镜像","Build image":"构建镜像","Build method":"构建方式","Build the image":"构建镜像","Builder":"构建器","Business Edition Feature":"商业版功能","business edition.":"商业版中提供。","Business Feature":"商业版","button":"复制值","By assigning newly created users to a team, they will be able to access the environments associated to that team. This setting is optional and if not set, newly created":"通过将新创建的用户分配给团队，他们将能够访问与该团队关联的环境。 此设置是可选的，如果未设置，新创建的用户将无法访问任何环境。","By default, all the users have access to the default namespace. Enable this option to set accesses on the default namespace.":"默认情况下，所有用户都可以访问默认namespace。 启用此选项可设置对默认namespace的访问。","By default, secrets will be available under":"默认情况下，机密将在容器中的","By DISABLING resource over-commit (highly recommended), you are only able to assign resources to namespaces that are less (in aggregate) than the cluster total":"通过禁用资源过度使用（强烈推荐），您只能将资源分配给（总体上）少于集群总数减去任何系统资源预留的命名空间。","By disabling the waiting room feature, all devices requesting association will be automatically associated and could pose a security risk. Are you sure?":"禁用等待室功能后，所有请求关联的设备都将自动关联，这可能会带来安全风险。是否确认？","By ENABLING resource over-commit, you are able to assign more resources to namespaces than is physically available in the cluster. This may lead to unexpected":"通过启用资源过度使用，您可以为命名空间分配比集群中物理可用的资源更多的资源。 如果没有足够的资源来满足需求，这可能会导致意外的部署失败。","Bypass file read permission checks and directory read and execute permission checks.":"忽略文件读取权限检查以及目录读取和执行权限检查。","Bypass file read, write, and execute permission checks.":"忽略文件的读取、写入和执行权限检查。","Bypass permission checks for operations on System V IPC objects.":"忽略 System V IPC 对象操作的权限检查。","Bypass permission checks for sending signals.":"忽略发送信号时的权限检查。","Bypass permission checks on operations that normally require the file system UID of the process to match the UID of the file.":"忽略要求进程的文件系统 UID 与文件 UID 相匹配的操作权限检查。","CA file":"CA 文件","Cache":"缓存 (Cache)","can be found":"可以在","Cancel":"取消","Cancel Container name edit":"取消容器名称修改","Cannot download a untagged image":"无法下载未标记的镜像","Cannot download an untagged image":"无法下载未打标签的镜像","Cannot download images from different nodes at the same time":"无法同时从不同节点下载镜像","Cannot re-pull as the image is inaccessible - either it no longer":"无法重新拉取，因为该镜像不可访问 - 镜像可能已不存在，或者标签/名称不再正确。","Cannot use this option with Edge Docker endpoints":"无法对Edge Docker端点使用此选项","Capabilities":"特权与能力 (Capabilities)","Categories":"分类","Category":"分类","Category filter":"分类筛选","Caution":"注意","Certificate Authority file for Kubernetes Helm repositories":"Kubernetes Helm 仓库的证书颁发机构文件","Change":"更改","Change ownership":"更改所有权","Change user password":"修改用户密码","Change window setting":"更新窗口设置","Changes to taints will immediately deschedule applications running on this node without the corresponding tolerations. Do you wish to continue?":"对污点的更改将立即取消调度在此节点上运行的应用程序，而没有相应的容忍度。 你想继续吗？","Changing from default is only recommended if you have additional layers of authentication in front of Portainer.":"在关闭 Portainer 之前，未活动时间超过此设置的用户将被自动注销。","Changing the ownership of this resource will potentially restrict its management to some users.":"更改此资源的所有权可能会限制某些用户对其进行管理。","Changing the publishing mode is not allowed until you delete all previously existing ports":"在你删除所有先前存在的端口之前，不允许改变发布模式","characters long.":"个字符。","Chart":"图表","Check-in Intervals":"签入间隔","Checking metrics API...":"检查指标 API...","Checking that Portainer can reach the repository.":"正在检查 Portainer 是否能够连接到仓库。","CI Build Number:":"CI 构建号：","CIFS Settings":"CIFS 设置","CIFS Version":"CIFS 版本","claim value regex":"值正则表达式","Claim value regex is required.":"值正则表达式是必需的。","Clean up":"清理","Clear all":"全部清除","Clear Docker build cache":"清理 Docker 构建缓存","CLI script for installing agent on your endpoint":"用于在端点上安装代理的 CLI 脚本","CLI script for installing agent on your Linux environment with Docker Swarm":"使用 Docker Swarm 在 Linux 环境中安装代理的 CLI 脚本","CLI script for installing agent on your Windows environment with Docker Swarm":"使用 Docker Swarm 在 Windows 环境中安装代理的 CLI 脚本","click here":"点击此处","Client ID":"客户端 ID","Client secret":"客户端密钥","Close":"关闭","Cluster":"集群","Cluster information":"集群信息","Cluster overview":"集群概述","Cluster successfully rebooted":"集群成功重启","Cluster successfully shutdown":"集群成功关闭","Cluster visualizer":"群集可视化","Cmd+F - Start searching":"Cmd+F - 开始搜索","Cmd+F for search":"按 Cmd+F 搜索","Cmd+G - Find next":"Cmd+G - 查找下一个","Cmd+Option+F - Replace":"Cmd+Option+F - 替换","Cmd+Option+R - Replace all":"Cmd+Option+R - 全部替换","Cmd+Shift+G - Find previous":"Cmd+Shift+G - 查找上一个","code":"引擎详情","Collapse sidebar":"收起侧边栏","Columns":"列显示设置","Command":"命令","Command & logging":"命令和日志","Command & Logging":"命令 & 日志","Command to execute.":"要执行的命令。","Commands & logging":"命令与日志","comment":"堆栈","Commit":"提交","Compilation tools:":"编译工具：","Compose":"Compose 文件","Compose file path is required":"? '必须填写 Compose 文件路径'","Compose path":"Compose 路径","Compose Stack":"Compose 栈","Condition for restart.":"重新启动的条件。","config":"配置","Config content must not be empty":"配置内容不能为空","Config details":"配置详细信息","Config successfully created":"配置成功创建","Config successfully removed":"配置成功删除","ConfigMaps & Secrets":"配置映射 & Secrets","Configs":"配置","Configs list":"配置列表","Configuration":"基本配置","configuration as environment variables":"配置中加载为环境变量：","configuration key":"配置 key","Configuration path":"配置路径","Configuration successfully applied":"配置成功应用","Configurations":"配置","Configure connection":"配置连接","Configure Git Repository":"配置 Git 仓库","configure ingress controller":"配置入口控制器","Configuring ingress controllers will allow users to expose application they deploy over a HTTP route.":"配置入口控制器将允许用户公开他们通过 HTTP 路由部署的应用程序。","Confirm":"确认","Confirm action":"确认操作","Confirm password":"确认密码","confirm prune images modal":"确认清理镜像模态框","Connect":"连接","Connect directly to a Portainer agent running inside a Docker or Kubernetes environment.":"直接连接到Docker或Kubernetes环境中运行的Portainer代理。","Connect Portainer to the container environment you want to manage.":"将Portainer连接到要管理的容器环境。","Connect to a kubernetes environment via URL/IP":"通过 URL/IP 连接到 kubernetes 环境","Connect to ACI environment via API":"通过 API 连接到 ACI 环境","Connect to Docker Standalone / Swarm via URL/IP, API or Socket":"通过 URL/IP、API 或 Socket 连接到 Docker Standalone / Swarm","Connect to Docker Standalone via URL/IP, API or Socket":"通过 URL/IP、API 或 Socket 连接至 Docker Standalone","Connect to Docker Swarm via URL/IP, API or Socket":"通过 URL/IP、API 或 Socket 连接到 Docker Swarm","Connect to existing environments":"连接到现有环境","Connect to Microsoft Azure ACI":"连接到 Microsoft Azure ACI","Connect to Microsoft Azure to manage Azure Container Instances (ACI).":"连接到 Microsoft Azure 以管理 Azure 容器实例 (ACI)。","Connect to other environments":"连接到其他环境","Connect to Podman via URL/IP or Socket":"通过 URL/IP 或 Socket 连接到 Podman","Connect to the environment directly via the Docker API.":"通过 Docker API 直接连接到环境。","Connect to the environment directly via the Docker socket.":"通过 Docker socket 直接连接到环境。","Connect to your ACI environment":"连接到您的 ACI 环境","Connect to your Docker Standalone environment":"连接到您的 Docker Standalone 环境","Connect to your Docker Swarm environment":"连接到您的 Docker Swarm 环境","Connect to your Kubernetes environment":"连接到你的 Kubernetes 环境","Connect to your Podman environment":"连接到您的 Podman 环境","Connect via socket":"通过socket连接","Connected Networks":"已连接的网络","Connected networks":"连接的网络","Connecting environment...":"正在连接环境...","Connecting to the Edge environment...":"正在连接到边缘环境...","Connecting...":"正在连接...","Connection error":"连接错误","Connection failed":"连接失败","Connection not tested yet.":"尚未测试连接。","Connection to LDAP failed":"连接到 LDAP 失败","Connection to LDAP successful":"连接到 LDAP 成功","Connectivity check":"连通性检查","Console":"控制台","Container":"容器","Container capabilities":"容器特权与能力 (Capabilities)","Container configuration":"容器配置","Container console":"容器控制台","Container details":"容器详情","Container health":"容器健康状态","Container ID":"容器 ID","Container image":"容器镜像","Container inspect":"容器详细信息检查","Container Instance":"容器实例","Container instances":"容器实例","container is required":"主机端口是必填项","Container joined network":"容器连接网络","container label":"容器标签","Container labels":"容器标签","Container list":"容器列表","Container logs":"容器日志","Container Name":"容器名称","Container name":"容器名称","Container name cannot be empty":".min(1, '容器名称不能为空')","Container name is required":"容器名称为必填项","Container path is required":"容器设备路径不能为空","Container port":"容器端口","container port":"容器端口","Container port number is required.":"容器端口号是必填项。","Container port number must be inside the range 1-65535.":"容器端口号必须在范围内 1-65535.","Container Removed":"容器已删除","Container resources":"容器资源","Container specification":"容器规格","Container statistics":"容器实时统计","Container status":"容器状态","Container successfully created":"容器已成功创建","Container successfully disconnected":"容器已成功退出网络","Container successfully killed":"容器强制终止成功","Container successfully paused":"容器已暂停","Container successfully re-created":"容器已成功重建","Container successfully removed":"容器删除成功","Container successfully renamed":"容器已成功重命名","Container successfully restarted":"容器重启成功","Container successfully resumed":"容器已恢复运行","Container successfully started":"容器启动成功","Container successfully stopped":"容器停止成功","Container webhook":"容器 Webhook","Containers":"容器","CONTAINERS":"容器","containers":"容器","Containers in network":"网络中的容器","containers running":"正在运行的容器","Containers using volume":"使用数据卷的容器","Context":"上下文","Continue":"继续","Control":"生成的 Docker 参数","copied":"复制的","Copy":"复制","Copy as Custom":"复制为自定义模板","Copy command":"复制代码","Copy link":"复制链接","Copy selected lines":"复制选中行","Copy token":"复制令牌","CORES":"核心","CPU limit":"CPU 限制","CPU reservation":"CPU 保留","CPU usage":"CPU 使用率","Create":"创建","Create a container webhook":"创建容器 Webhook","Create a Kubernetes cluster on existing infrastructure":"在现有基础设施上创建 Kubernetes 集群","Create a service webhook":"创建网络钩子(webhook)服务","Create a Stack webhook":"创建堆栈 webhook","Create a Webhook":"创建 Webhook","Create a webhook (or callback URI) to automate the recreate this container. Sending a POST request to this callback URI (without requiring any authentication) will pull the most up-to-date version of the associated image and recreate this container.":"创建用于自动重建此容器的 Webhook（或回调 URL）。向此回调 URL 发送 POST 请求（无需任何身份验证）将拉取相关镜像的最新版本并重新创建此容器。","Create a webhook (or callback URI) to automate the update of this service. Sending a POST request to this callback URI (without requiring any authentication) will pull the most up-to-date version of the associated image and re-deploy this service.":"创建网络钩子（或回调URI）以自动更新此服务。向此回调URI发送POST请求（无需任何身份验证）将获取关联镜像的最新版本并重新部署此服务。","Create a webhook (or callback URI) to automate the update of this stack. Sending a POST request to this callback URI (without requiring any authentication) will pull the most up-to-date version of the associated image and re-deploy this stack.":"创建 webhook（或回调 URI）以自动更新此堆栈。向此回调 URI 发送 POST 请求（无需任何身份验证）将拉取相关镜像的最新版本并重新部署此堆栈。","Create access":"创建访问","Create access token":"创建访问令牌","Create config":"创建配置","Create container":"创建容器","Create container instance":"创建容器实例","Create Custom Template":"创建自定义模板","Create custom template":"创建自定义模板","Create Custom template":"创建自定义模板","Create environment":"创建环境","Create environment group":"创建环境组","Create from manifest":"从清单创建","Create group":"创建分组","Create Helm repository":"创建 Helm 仓库","Create image":"从容器创建镜像","Create Kubernetes cluster":"创建 Kubernetes 集群","Create namespace":"创建 namespace","Create network":"创建网络","Create new source":"创建新资源库","Create registries":"创建镜像仓库","Create registry":"添加镜像仓库","Create Schedule":"创建计划","Create service":"创建服务","Create Source":"创建数据源","Create special files using mknod(2).":"使用 mknod(2) 创建特殊设备文件。","Create stack":"创建堆栈","Create tag":"创建标签","Create team":"创建团队","Create template from application":"从应用程序创建模板","Create template from stack":"从堆栈创建模板","Create the group":"创建群组","Create the network":"创建网络","Create the profile":"创建Profile","Create the secret":"创建秘钥","Create the service":"创建服务","Create the volume":"创建卷","Create user":"创建用户","Create volume":"创建卷","Created":"创建时间","Created at":"创建于","Created schedule successfully":"计划创建成功","Creating access...":"正在创建访问...","Creating custom template...":"正在创建自定义模板...","Creating environment...":"正在创建环境...","Creating image...":"正在创建镜像...","Creating network...":"正在创建网络...","Creating profile...":"创建Profile中...","Creating secret...":"创建秘钥那个...","Creating service...":"创建服务中...","Creating tag...":"正在创建标签...","Creating team...":"正在创建团队...","Creating user...":"正在创建用户...","Creating volume...":"创建卷中...","Creation":"创建","Creation Date":"创建日期","Creation in progress...":"正在创建。。。","Cron rule":"Cron 规则","Ctrl+F - Start searching":"Ctrl+F - 开始搜索","Ctrl+F for search":"按 Ctrl+F 搜索","Ctrl+G - Find next":"Ctrl+G - 查找下一个","Ctrl+Insert - Copy":"Ctrl+Insert - 复制","Ctrl+Shift+F - Replace":"Ctrl+Shift+F - 替换","Ctrl+Shift+G - Find previous":"Ctrl+Shift+G - 查找上一个","Ctrl+Shift+R - Replace all":"Ctrl+Shift+R - 全部替换","Current password":"当前密码","Custom":"自定义","custom":"自定义","Custom OAuth provider":"自定义 OAuth 提供商","Custom registry":"自定义注册表","Custom registry details":"自定义仓库信息","Custom template":"自定义模板","Custom template deployment":"自定义模板部署","Custom template successfully created":"已成功创建自定义模板","Custom template successfully updated":"自定义模板已成功更新","Custom template title must be less than or equal to 200 characters":"自定义模板标题不能超过 200 个字符","custom template view":"自定义模板视图","Custom Templates":"自定义模板","Custom templates":"自定义模板","Customize stack":"自定义栈配置","Dangling":"虚悬 (Dangling)","Dangling images are untagged and no longer referenced by any repository.":"虚悬镜像即未打标签且不再被任何镜像仓库引用的无用镜像。","Dark and High-contrast theme are experimental. Some UI components might not display properly.":"黑暗和高对比度主题是实验性的。 某些 UI 组件可能无法正确显示。","Dark Theme":"深色主题","Dashboard":"仪表盘","Data access policy":"数据访问政策","Data persistence":"数据持久化","Database Version:":"数据库版本：","Date":"日期","Date Range":"日期范围","De-associate":"解除关联","Deactivating ingresses may cause applications to be unaccessible. All ingress configurations from affected applications will be removed.":"停用入口可能会导致应用程序无法访问。 来自受影响应用程序的所有入口配置都将被删除。","Dead":"已失效 (Dead)","Default":"默认","Default location":"默认位置","Default logging driver":"默认日志驱动 (Default)","default region is us-east-1 if left empty":"留空时默认区域为 us-east-1","Default registry Settings updated successfully":"默认仓库设置已成功更新","Default team":"默认团队","default user":"默认用户","Default Value":"默认值","Default values set here will be available to choose as an option for edge environment creation":"在此处设置的默认值将作为边缘环境创建的可选选项提供","Define a cron schedule":"定义 Cron 定时计划","Define minimum length for user-generated passwords.":"定义用户生成密码的最小长度。","Define or paste the content of your config here":"在此处定义或粘贴您的配置内容","Define or paste the content of your docker compose file here":"在此处定义或粘贴 docker compose 文件的内容","Define or paste the content of your Dockerfile here":"在此处定义或粘贴 Dockerfile 的内容","Define or paste the content of your manifest file here":"在此处定义或粘贴 manifest 文件的内容","Define which registry can be used by users who have access to this namespace.":"定义有权访问此namespace的用户可以使用哪个注册表。","Define your own registry":"自定义私有镜像仓库","Delete":"删除","Delete all unused images":"删除所有未使用的镜像","Delete all unused images, even if they are tagged.":"删除所有未使用的镜像，即使它们带有标签。","Delete Environment Group":"删除环境分组","Delete the service":"删除服务","Delete this image":"删除此镜像","Delete this network":"删除此网络","Delete this stack":"删除此堆栈","Delete this team":"删除此团队","Delete this user":"删除此用户","Deleted":"已删除","Deletion in progress...":"正在删除...","Dependencies:":"依赖项：","Deploy":"部署","Deploy a single-node Kubernetes edge environment with KubeSolo":"使用 KubeSolo 部署单节点 Kubernetes 边缘环境","Deploy an agent":"部署 Agent","Deploy application":"部署应用","Deploy Kubernetes resources":"部署 Kubernetes 资源","Deploy stacks and jobs to many edge environments from a single":"从单一的 Portainer 实例将堆栈和任务(Jobs)部署到多个边缘环境。","Deploy the container":"部署容器","Deploy the stack":"部署栈","Deploy this application on nodes that respect":"在遵守以下所有放置规则的节点上部署此应用程序。放置规则基于节点标签。","Deploying Stacks":"部署中堆栈","Deploying...":"部署中...","Deployment":"部署","Deployment error":"部署错误","Deployment failed.":"部署失败。","Deployment in progress...":"正在部署中...","Deployment options":"部署选项","Deployment sync options":"部署同步选项","Deployment type":"部署类型","Desc":"倒序","Description":"描述","Description is required.":"描述为必填项","Description must be at most 128 characters":".max(128, '描述最多 128 个字符')","Detach":"分离","Detach from Git":"从 Git 分离","detached":"独立","Detachment in progress...":"分离中...","Details":"详情","Devices":"设备映射 (Devices)","Directly connect to the Docker API":"直接连接到 Docker API","Directory is required":"目录是必填项","Disable":"禁用","Disable bind mounts for non-administrators":"为非管理员禁用绑定挂载","Disable container capabilities for non-administrators":"为非管理员禁用容器功能","Disable device mappings for non-administrators":"为非管理员禁用设备映射","Disable Edge Environment Waiting Room":"禁用边缘环境等待室","Disable privileged mode for non-administrators":"为非管理员禁用特权模式","Disable sysctl settings for non-administrators":"禁用非管理员的 sysctl 设置","Disable the use of host PID 1 for non-administrators":"禁止非管理员使用主机 PID 1","Disable the use of Stacks for non-administrators":"禁止非管理员使用堆栈","Disabled":"已禁用","Disabling this option allows you to pause the log collection process and the auto-scrolling.":"禁用此选项可让您暂停日志收集过程和自动滚动。","Disassociate":"解除关联","Disconnect":"断开连接","Disk usage":"磁盘使用","Disk usage on the partition backing Docker's data directory. Docker usage includes images, container layers, volumes, and build cache.":"支持 Docker 数据目录的分区上的磁盘使用情况。Docker 使用量包括镜像、容器层、卷和构建缓存。","Disk usage requires agent version 2.42.0 or later. Upgrade your agent to enable this feature.":"磁盘使用率功能需要代理版本 2.42.0 或更高版本。请升级您的代理以启用此功能。","Dismiss":"关闭","Dismiss error (still visible in logs)":"忽略错误（日志中仍可查看）","Display node labels":"显示节点标签","Display timestamps":"显示时间戳","Display User/Group matching":"显示匹配的用户/组","Display Users":"显示用户","DN entries":"DN 记录","Do you need help? View the Docker Service documentation":"你需要帮助吗？在","Do you want really want to bring the nodes out of maintenance mode?":"您真的想让节点退出维护模式吗？","Do you want really want to put the node in maintenance mode?":"您真的想将节点置于维护模式吗？","Do you want really want to remove the node from the cluster?":"您真的要从集群中删除节点吗？","Do you want really want to remove this drive from the storage pool?":"您真的要从存储池中删除此驱动器吗？","Do you want really want to remove this snapshot?":"是否确实要删除此快照？?","Do you want to delete the network?":"您想删除此网络吗？","Do you want to delete the selected team(s)? Users in the team(s) will not be deleted.":"是否要删除所选团队？团队中的用户将不会被删除。","Do you want to delete this team? Users in this team will not be deleted.":"确定要删除此团队吗？团队中的用户不会被删除。","Do you want to detach the stack from Git?":"您想将此堆栈与 Git 分离吗？","Do you want to force an update of the selected service(s)? All the tasks associated to the selected service(s) will be recreated.":"是否要强制更新所选服务？ 将重新创建与所选服务关联的所有任务。","Do you want to force an update of the service? All the tasks associated to the service will be recreated.":"是否要强制更新服务？将重新创建与服务关联的所有任务。","Do you want to force an update of the stack?":"您想强制更新堆栈吗？","Do you want to remove the selected access token(s)? Any script or application using these tokens will no longer be able to invoke the Portainer API.":"确定要删除选中的访问令牌吗？使用这些令牌的任何脚本或应用程序将无法再调用 Portainer API。","Do you want to remove the selected application(s)?":"您要删除选定的应用程序吗？","Do you want to remove the selected edge job(s) ?":"您要删除选定的边缘脚本吗？","Do you want to remove the selected namespace(s)? All the resources associated to the selected namespace(s) will be removed too.":"您要删除选定的命名空间吗？ 与所选命名空间关联的所有资源也将被删除。","Do you want to remove the selected network(s)?":"确定要删除所选网络吗？","Do you want to remove the selected service(s)? All the containers associated to the selected service(s) will be removed too.":"您要删除选定的服务吗？ 与所选服务关联的所有容器也将被删除。","Do you want to remove the selected stack(s)? Associated services will be removed as well.":"确认要删除选中的堆栈吗？关联的服务也将一并删除。","Do you want to remove the selected users? They will not be able to login into Portainer anymore.":"确定要删除选中的用户吗？他们将无法再登录 Portainer。","Do you want to remove the selected volume(s)?":"确认要删除选中的存储卷吗？","Do you want to remove the stack? Associated services will be removed as well":"您想删除此堆栈吗？关联的服务也将被删除","Do you want to remove the stack? Associated services will be removed as well.":"是否要删除堆栈？相关服务也将被删除。","Do you want to remove this profile?":"您要删除此配置文件吗？","Do you want to remove this service? All the containers associated to this service will be removed too.":"是否要删除此服务？与此服务关联的所有容器也将被删除。","Do you want to remove this user? This user will not be able to login into Portainer anymore.":"确定要删除此用户吗？该用户将无法再登录 Portainer。","Do you want to remove this volume?":"是否要删除此卷？","Docker API version":"Docker API 版本","Docker configuration":"Docker 配置","Docker documentation":"Docker 文档","Docker documentation.":"Docker 官方文档。","Docker features configuration":"Docker 功能配置","Docker hosts and Swarm clusters":"Docker 主机与 Swarm 集群","Docker Hub (anonymous)":"Docker Hub (匿名)","Docker on ,":"Docker 已开启，","Docker requires you to connect to a":"Docker 要求你连接到","Docker security settings":"Docker 安全设置","Docker Security Settings":"Docker 安全设定","docker stack deploy":"命令部署。","Docker Standalone":"Docker 单机版","Docker {{ image.DockerVersion }} on {{ image.Os }}, {{ image.Architecture }}":"适用于 {{ image.Os }}、{{ image.Architecture }} 架构的 Docker {{ image.DockerVersion }}","Docker-compatible API":"Docker 兼容 API","Dockerfile content must not be empty":"Dockerfile 内容不能为空","Dockerfile details":"Dockerfile 详情","Dockerfile path":"Dockerfile 路径","DockerHub (anonymous)":"DockerHub (匿名)","DockerHub access token":"DockerHub 访问令牌 (Access Token)","DockerHub account details":"DockerHub 账户信息","DockerHub authenticated account":"DockerHub 认证账户","dockerhub guide":"DockerHub 官方指引","DockerHub password":"DockerHub 密码","DockerHub username":"DockerHub 用户名","dockerhub-prod-us":"例如 dockerhub-prod-us","does not have a previous spec":"没有以前的规格","Domain Name":"域名 (Domain Name)","Domain root":"域名根","Done":"完成","Don’t clear set-user-ID and set-group-ID permission bits when a file is modified.":"修改文件时不清除 set-user-ID 和 set-group-ID 权限位。","down":"离线","Down":"离线","Download":"下载","Download backup":"下载备份","Download backup file":"下载备份文件","Download in progress...":"下载进行中...","Download logs":"下载日志","Downloaded backup successfully":"已成功下载备份","Downloading backup":"下载备份中","Downloading settings...":"正在下载设置...","Draining this node will cause all workloads to be evicted from that node. This might lead to some service interruption. Are you sure?":"耗尽此节点将导致所有工作负载从该节点驱逐。 这可能会导致某些服务中断。 你确定吗？","Drive removed from storage pool":"从存储池中删除驱动器","Driver":"驱动","Driver configuration":"驱动配置","Driver options":"驱动选项","Driver options are specific to the selected driver. Please refer to the selected driver documentation.":"驱动选项特定于所选驱动。请参阅所选驱动的文档。","Drives":"驱动","DST":"夏令时","Duplicate":"复制","Duplicate/Edit":"复制/编辑","Duplication in progress...":"复制中...","e.g. /bin/sh -c":"例如 /bin/sh -c","e.g. /cio/myProfile":"例如 /cio/myProfile","e.g. /dev/tty0":"例如 /dev/tty0","e.g. /path/in/container":"例如 /path/in/container","e.g. /path/on/host":"例如 /path/on/host","e.g. /tmp/portainer/data":"例如 /tmp/portainer/data","e.g. 1.0.0.1, 2606:4700:4700::1001":"例如 1.0.0.1, 2606:4700:4700::1001","e.g. 1.1.1.1, 2606:4700:4700::1111":"例如 1.1.1.1, 2606:4700:4700::1111","e.g. 10.0.0.10 or mydocker.mydomain.com":"例如 10.0.0.10 或 mydocker.mydomain.com","e.g. 10.0.0.10:5000 or myregistry.domain.tld":"例如 10.0.0.10:5000 或 myregistry.domain.tld","e.g. 10.0.1.1":"例如 10.0.1.1","e.g. 12-34-56-78-9a-bc":"例如 12-34-56-78-9a-bc","e.g. 15m":"例如: 15m","e.g. 172.20.0.0/16":"例如：172.20.0.0/16","e.g. 172.20.0.7":"例如 172.20.0.7","e.g. 172.20.10.11":"例如：172.20.10.11","e.g. 172.20.10.128/25":"例如：172.20.10.128/25","e.g. 2001:db8::/48":"例如：2001:db8::/48","e.g. 2001:db8::/64":"例如：2001:db8::/64","e.g. 2001:db8::1":"例如：2001:db8::1","e.g. 80":"例如 80","e.g. 8080":"例如 8080","e.g. a:b:c:d::1234":"例如 a:b:c:d::1234","e.g. admin":"例如 admin","e.g. bar":"例如 1","e.g. com.docker.network.bridge.enable_icc":"例如：com.docker.network.bridge.enable_icc","e.g. com.example.foo":"例如 com.example.foo","e.g. development":"例如：development","e.g. docker-prod01 / kubernetes-cluster01":"例如 docker-prod01 / kubernetes-cluster01","e.g. driverName":"例如：driverName","e.g. eth0 or ens160 ...":"例如 eth0 or ens160 ...","e.g. example.com":"例如 example.com","e.g. FOO":"例如 net.ipv4.ip_forward","e.g. jdoe":"例如：jdoe","e.g. manager":"例如 manager","e.g. mountpoint":"例如：mountpoint","e.g. my-app":"例如 my-app","e.g. my-group":"例如：我的分组","e.g. my-image:my-tag":"例如: my-image:my-tag","e.g. my-registry":"例如 my-registry","e.g. myContainer":"例如 myContainer","e.g. myImage:myTag":"例如 myImage:myTag","e.g. myNetwork":"例如：myNetwork","e.g. mystack":"例如：mystack","e.g. mytemplate":"例如：mytemplate","e.g. myVolume":"例如：myVolume","e.g. node.role":"例如 node.role","e.g. production environments...":"例如：生产环境...","e.g. ps aux":"例如 ps aux","e.g. registry:port/my-image:my-tag":"例如: registry:port/my-image:my-tag","e.g. true":"例如：true","e.g. web01":"例如 web01","ECR connection details":"ECR 连接信息","edge administrator":"边缘管理员","Edge Agent":"Edge 代理","Edge agent default poll frequency":"Edge agent 默认轮询频率","Edge agent deployment script":"边缘 Agent 部署脚本","Edge Agent Standard":"边缘代理标准版","Edge agent update and rollback":"Edge agent 更新与回滚","Edge compute":"边缘计算","Edge Compute":"边缘计算","Edge Compute enabled":"边缘计算已启用","Edge Compute lets Portainer manage environments that it cannot":"边缘计算使 Portainer 能够管理无法直接访问的环境 —— 例如远程设备、NAT 或防火墙后的环境，或网络连接不稳定的站点。","Edge Compute settings":"边缘计算设置","Edge Configurations":"边缘配置","Edge Groups":"Edge 分组","Edge identifier":"边缘标识符 (Edge ID)","Edge information":"边缘环境信息","Edge job configuration":"Edge job配置","Edge Jobs":"边缘任务","Edge key":"边缘密钥 (Edge key)","Edge Stacks":"边缘堆栈","Edge Templates":"边缘模板","Edit":"编辑","Edit Change Window":"编辑变更窗口","Edit container name":"编辑容器名称","Edit Custom template":"编辑自定义模板","Edit Custom Template":"编辑自定义模板","Edit stack settings":": '编辑堆栈设置'","Edit this application":"编辑此应用程序","Edition is not allowed while the Load Balancer is in 'Pending' state":"当负载平衡器处于","Editor":"编辑器","Effective access viewer":"有效访问查看器","Effective role for each environment will be displayed for the selected":"将显示所选用户在每个环境中的有效角色。","Effective role for each environment will be displayed for the selected user":"将为所选用户显示每个环境的有效角色","effectively prevent the usage of a specific storage option inside this namespace.":"有效地防止在这个namespace内使用特定的存储选项。","Email is required":"邮箱是必填项","Employ features that can block system suspend.":"使用可阻止系统挂起的功能。","Enable":"启用","Enable a webhook to trigger an immediate redeployment on demand.":"启用 Webhook 以便按需触发立即重新部署。","Enable access control":"启用访问控制","Enable and configure ingresses available to users when deploying applications.":"在部署应用程序时启用和配置用户可用的入口。","Enable and continue":"? '启用并继续'","Enable and disable kernel auditing; change auditing filter rules; retrieve auditing status and filtering rules.":"启用和禁用内核审计；更改审计过滤规则；获取审计状态与过滤规则。","Enable auto scaling for this application":"为此应用程序启用自动缩放","Enable Change Window":"启用更新窗口","Enable Edge Compute features":"启用边缘计算功能","Enable edge compute features":"启用 edge 计算功能","Enable Edge Environment Waiting Room":"启用边缘环境等待室 (Waiting Room)","Enable features using the metrics API":"使用指标 API 启用功能","Enable front-end data caching for Kubernetes environments":"为 Kubernetes 环境启用前端数据缓存","Enable GPU":"启用 GPU","Enable host management features":"启用主机管理功能","Enable host management features: host system browsing and advanced host details.":"启用主机管理功能：主机系统浏览和高级主机详细信息。","Enable manual container attachment":"允许手动连接容器","Enable polling":"启用轮询","Enable publishing for this application":"为此应用程序启用发布","Enable this option if the server is configured for Anonymous access.":"如果服务器配置为允许匿名访问，请启用此选项。","Enable this option if want to use StartTLS to secure the connection to the server. Ignored if Use TLS is selected.":"如果要使用 StartTLS 来保护与服务器的连接，请启用此选项。 如果选择使用 TLS，则忽略。","Enable this option if you need to specify credentials to connect to a private registry.":"如果您需要指定凭据连接到私有镜像仓库，请启用此选项。","Enable this option if you need to specify credentials to connect to this registry.":"如果您需要指定凭据连接到此镜像仓库，请启用此选项。","Enable this option if you need to specify TLS certificates to connect to the LDAP server.":"如果您需要指定 TLS 证书以连接到 LDAP 服务器，请启用此选项。","Enable this option if you want to use StartTLS to secure the connection to the server. Ignored if Use TLS is selected.":"如果您希望使用 StartTLS 保护与服务器的连接，请启用此选项。如果选择了“使用 TLS”，则忽略此项。","Enable this setting to use Portainer Edge Compute capabilities.":"启用此设置以使用 Portainer 边缘计算功能。","Enable volume management for non-administrators":"允许非管理员进行卷管理","Enabled":"已启用","Enables the redirection of any route published via ingress to the root path of the application, e.g. /path remaps to /":"启用将通过入口发布的任何路由重定向到应用程序的根路径, 例如 /path remaps to /","Enabling authentication will store the credentials and it is advisable to use a git service account":"启用身份验证将存储凭据，建议使用 git 服务帐户","Enabling front-end data caching can mean that changes to Kubernetes":"启用前端数据缓存可能导致其他用户或在 Portainer 外部对 Kubernetes 集群所做的更改最多需要 5 分钟才会显示在当前会话中。该缓存仅适用于 Kubernetes 环境。","Enabling front-end data caching can mean that changes to Kubernetes clusters made by other users or outside of Portainer may take up to five minutes to show in your session. This caching only applies to Kubernetes environments.":"启用前端数据缓存后，其他用户或在 Portainer 外部对 Kubernetes 集群做出的更改，最多可能需要五分钟才会在您的会话中显示。此缓存仅适用于 Kubernetes 环境。","Enabling the load balancer feature will allow users to expose application they deploy over an external IP address assigned by cloud provider.":"启用负载均衡器功能将允许用户公开他们通过云提供商分配的外部 IP 地址部署的应用程序。","Enabling this feature will allow users to use specific features like autoscaling and to see container and node resource usage.":"启用此功能将允许用户使用自动缩放等特定功能并查看容器和节点资源使用情况。","Enforce code-based deployment":"强制使用基于代码的部署","Enforce use of Portainer generated Edge ID":"强制使用由 Portainer 生成的 Edge ID","Engine":"引擎","Engine Details":"引擎详情","Engine Labels":"引擎标签","Ensure":"请确保您的主机上已安装","Ensure that":"确保","Ensure that you have deployed the Portainer agent in your cluster first. Refer to the platform related command below to deploy it.":"确保首先在集群中部署了Portainer代理。请参阅下面与平台相关的命令以部署它。","Ensure that you have started the Portainer container with the following Docker flag":"确保已使用以下Docker标志启动Portainer容器：","Ensure that your cloud provider allows you to create load balancers if you want to use this feature. Might incur costs.":"如果您想使用此功能，请确保您的云提供商允许您创建负载均衡器。 可能会产生费用。","Enter - Find next":"Enter - 查找下一个","Enter a note about this application...":"输入有关此应用程序的注释...","Enter maintenance":"进入维护","Enter no of lines...":"输入行数...","Enter the connection details and test the connection before proceeding":"请输入连接详情并测试连接，之后再继续操作","Enter your password":"请输入密码","Enter your username":"请输入用户名","Entry is required":"条目内容不能为空","Entrypoint":"入口点 (Entrypoint)","ENTRYPOINT":"入口点","Env":"环境变量","ENV":"环境变量 (ENV)","Environment":"环境","environment":"环境","Environment access":"环境访问","environment access view":"环境访问视图","Environment address":"环境地址","Environment administrator":"环境管理员","Environment changes will not take effect until redeployment occurs manually or via webhook.":"环境变更需通过手动重新部署或 webhook 触发重新部署后才会生效。","environment configuration view":"环境配置视图","Environment connected":"环境连接","Environment created":"环境已创建","Environment de-associated":"环境解除关联","Environment details":"环境详情","Environment disassociated":"环境已解除关联","environment group":"环境分组","Environment group":"环境分组","Environment Group":"环境分组","Environment group access":"环境组访问","Environment group deleted":"环境分组删除成功","Environment group details":"环境组详细信息","Environment group management":"环境分组管理","Environment group successfully removed":"成功删除环境组","Environment Groups":"环境分组","Environment groups":"环境组","Environment info":"环境信息","Environment is required":"环境是必填项","Environment management":"环境管理","Environment registries":"环境镜像仓库","Environment successfully added to group":"环境已成功添加到组","Environment successfully disassociated":"环境已成功解除关联","Environment successfully removed":"已成功删除环境","Environment successfully removed from group":"环境已成功从组中删除","Environment summary":"环境概览","Environment type":"环境类型","Environment updated":"环境已更新","Environment URL":"环境 URL","environment variable":"环境变量","Environment variable":"环境变量","Environment variable name is required":"必须提供环境变量名称","Environment variable name is required.":"环境变量名称是必需的。","Environment variables":"环境变量","environment variables in your compose file":"在 compose 文件中使用环境变量","Environment Wizard":"环境向导","Environment-related":"环境管理","Environment:":"环境:","Environments":"环境","Environments online and up-to-date":"环境已上线并保持最新状态","Environments URL":"环境 URL","Environments view":"环境管理","environments view":"环境视图","Error":"错误","Error dismissed successfully":"错误提示已忽略","Error message":"错误消息","Error Stacks":"错误堆栈","Establish leases on arbitrary files (see fcntl(2)).":"在任意文件上建立租约 (参考 fcntl(2))。","Event list":"事件列表","Events":"事件","Exclude IP":"排除 IP","Exclude ip cannot be the same as gateway.":"排除的 IP 不能与网关相同。","Exec":"执行命令","Exec Console":"执行控制台","Exec instance created":"Exec 实例已创建","Exec instance exited":"Exec 实例已退出","Exec instance started":"Exec 实例已启动","Exec into container as":"以指定身份进入容器执行命令","Execute":"执行命令 (Execute)","executed health status":"执行健康状态","Exit maintenance":"退出维护","Exited":"已退出","exited with status code":"已退出，状态代码为","Export":"导出","Export as CSV":"导出为CSV","Export backup":"导出备份","Export in progress...":"导出进行中...","Export this image":"导出此镜像","exported":"导出","Exported backup to S3 successfully":"已成功将备份导出至 S3","EXPOSE":"映射端口","external":"外部的","Extra networks":"额外网络","Extra search configuration":"额外的搜索配置","fa fa-tags":"镜像标签","fa fa-user-check":"自定义OAuth提供程序","Failed":"失败","Failed applying changes":"应用更改失败","Failed creating LDAP connection: LDAP Result Code 200 \"Network Error\": dial tcp: missing address":"创建 LDAP 连接失败：LDAP 结果代码 200 \"网络错误\"：拨号 tcp：缺少地址","Failed initializing features service":"初始化功能服务失败","Failed loading auth activity logs":"加载身份验证活动日志失败","Failed loading certificate info":"加载证书信息失败","Failed loading custom templates":"加载自定义模板失败","Failed loading DockerHub pull rate limits":"加载DockerHub拉取频率限制失败","Failed loading environment":"加载环境失败","Failed loading page data":"加载页面数据失败","Failed loading templates":"加载模板失败","Failed loading user activity logs":"加载用户活动日志失败","Failed loading user activity logs csv":"加载用户活动日志 csv 失败","Failed redeploying application":"重新部署应用程序失败","Failed redeploying stack":"重新部署堆栈失败","Failed removing template":"删除模板失败","Failed saving settings":"保存设置失败","Failed to clear Docker build cache":"清除 Docker 构建缓存失败","Failed to connect to the registry. Please check your credentials.":"连接到镜像仓库失败，请检查您的凭据。","Failed to delete template":"无法删除模板","Failed to deploy stack":"未能部署堆栈","Failed to duplicate template":"复制模板失败","Failed to load group details":"!isLoading && !group ? '无法加载分组详细信息' : undefined","Failed to load networks.":"无法加载网络。","Failed to prune images":"清理镜像失败","Failed to update limits":"更新资源限制失败","Failed to update node":"无法更新节点","Failue":"无法创建标签","Failure":"失败","Failure count":"连续失败次数","Failure loading":"加载失败","Fetch":"获取","Fetch Admin Group(s)":"获取管理员组","Fetch interval":"获取间隔","field must consist of lower case alphanumeric characters, '-' or '.', and must start and end with an alphanumeric character (e.g.":"此字段必须由小写字母数字字符、“-”或“.”组成，并且必须以字母数字字符开头和结尾 (例如","File":"文件","File is required":"文件是必填项","File is required for upload method":"对于上传方法，文件是必填项","File name":"文件名","File too large! Try uploading a file smaller than 1MB":"文件太大！请尝试上传小于 1MB 的文件","File type is invalid.":"文件类型无效。","Filename":"文件名","Filesystem":"文件系统","Filter":"筛选","Filter by activity":"按活动状态过滤","Filter by application type":"按应用程序类型筛选","Filter by environment status":"按环境状态过滤","Filter by state":"按状态过滤","Filter by usage":"按使用状态筛选","Filter groups...":"过滤分组...","Find this token in the Portainer server logs":"在 Portainer 服务端日志中可找到此令牌","Find this token in the Portainer server logs (docker logs &lt;container&gt;).":"在 Portainer 服务端日志中可找到此令牌 (docker logs &lt;container&gt;)。","Finish":"完成","Finished":"结束时间","Folder Name":"文件夹 (CN)","for":"·","for configuration":"进行配置","for configuration.":"进行配置。","For information on how to generate a DockerHub Access Token, follow the":"如需了解如何生成 DockerHub 访问令牌，请参阅","For information on how to generate a GitLab Personal Access Token, follow the":"如需了解如何生成 GitLab 个人访问令牌，请遵循","For information on how to generate an Access Key, follow the":"如需了解如何生成访问密钥，请遵循","for more details.":"获取更多详情。","for more information.":"获取更多信息。","For those prestaging the edge agent, use the following join token to associate the Edge agent with this environment.":"对于预加载Edge代理的用户，请使用以下连接token将Edge代理与此环境关联。","for your environment, regardless of how":"，无论集群中有多少个节点。您","for your environment, regardless of how many nodes are in the cluster. You do":"适用于您的环境，无论集群中有多少个节点。您","Force HTTPS only":"强制仅使用 HTTPS","Force redeployment":"强制重新部署","Force Remove":"强制删除","Force remove":"强制移除","Force Secure cookies":"强制使用安全 Cookie","Forcing HTTPs only will cause Portainer to stop listening on the HTTP port. Any edge agent environment that is using HTTP will no longer be available.":"仅强制使用HTTPs将导致Portainer停止在HTTP端口上侦听。使用HTTP的任何edge代理环境将不再可用。","Forcing secure cookies is intended for when users are accessing Portainer via a TLS-terminating reverse proxy or Kubernetes ingress. Forcing secure cookies when accessing Portainer over plain HTTP will break Portainer login entirely.":"强制使用安全 Cookie 适用于用户通过 TLS 终止型反向代理或 Kubernetes Ingress 访问 Portainer 的场景。如果通过普通 HTTP 访问 Portainer 时强制使用安全 Cookie，会导致 Portainer 完全无法登录。","Forcing the removal of the image will remove the image even if it has multiple tags or if it is used by stopped containers.":"强制删除镜像将删除镜像，即使该镜像有多个标记或被停止的容器使用。","Format is one of: user, user:group, uid or uid:gid":"格式之一：user、user:group、uid 或 uid:gid","format. If you omit the tag the default":"。如果省略标签，则默认使用","from the root of your repository (requires a yaml, yml, json, or hcl":"的路径（需要 yaml, yml, json, 或 hcl 文件后缀）。","from the root of your repository (requires a yaml, yml, json, or hcl file extension).":"请在仓库根目录下操作（要求文件扩展名为 yaml、yml、json 或 hcl）。","Full control of all resources in an environment":"对环境中所有资源的完全控制权","Full control of assigned resources in an environment":"对环境中分配的资源拥有完全控制权","Gateway":"网关","General":"常规设置","Get Help":"获取帮助","Get Started":"开始使用","Get started below with your local portainer or connect more":"从下方开始使用您的本地 Portainer 或连接更多容器环境。","Get started below with your local portainer or connect more container environments.":"从下面开始使用您的本地 portainer 或连接更多容器环境。","Ghost":"僵尸 (Ghost)","Git Commit:":"Git 提交记录：","Git repository":"Git 仓库","git repository could not be found, please ensure that the URL is correct":"找不到 git 仓库，请确认 URL 正确","Github OAuth provider":"Github OAuth 提供商","GitLab container registry":"GitLab 容器镜像仓库","Gitlab container registry":"Gitlab 容器注册表","GitLab guide":"GitLab 官方指引","gitlab guide":"Gitlab指南","GitLab projects":"GitLab 项目","Gitlab projects":"GitLab 项目列表","GitLab registry connection details":"GitLab 镜像仓库连接信息","Gitlab registry connection details":"Gitlab注册表连接详细信息","GitOps Sources":"GitOps 源","GitOps Workflows":"GitOps 工作流","Global":"全局","Globally-set":"全局配置","Go to cluster visualizer":"转到群集可视化工具","goes in out of memory":"内存不足","Good password":"中等密码","google":"谷歌","Google OAuth provider":"Google OAuth 提供商","governed":"分组","GPU in the UI is not currently enabled for this environment.":"当前环境未在 UI 中启用 GPU 管理支持。","GPU Name":"GPU 名称","GPU support is currently limited to NVIDIA graphics cards only.":"GPU 支持目前仅限 NVIDIA 显卡。","Group":"分组","Group Base DN":"组基础 DN","Group Filter":"组过滤","Group Membership Attribute":"组成员属性","Group Name":"分组名称","Group search configurations":"组搜索配置","Group Search Path (optional)":"组搜索路径（可选）","Group successfully created":"组已成功创建","Group successfully updated":"群组更新成功","Group type":"群组类型","Group:":"分组:","Groups":"分组","Groups allows users to automatically be added to Portainer teams. However, automatically removing users from teams to keep it fully in sync is available in the Business Edition.":"组功能允许用户自动添加到 Portainer 团队中。不过，为保持完全同步而自动将用户从团队中移除的功能仅在 Business Edition（商业版）中提供。","Have a look at":"看一下","HEAD":"引用通常的","Health":"状态","Health check":"健康检查","Healthy":"健康","heartbeat":"中心","Helm repositories":"Helm 仓库","Helm repository":"Helm 仓库","Help":"帮助","Help / About":"帮助 / 关于","Helpdesk":"服务台","here":"此处","here.":"这里。","Hidden container settings updated":"隐藏容器设置已更新","Hidden containers":"隐藏容器","Hide":"收起","Hide advanced options":"隐藏高级选项","Hide bind mounts for non-administrators":"对非管理员隐藏绑定挂载","Hide configuration":"隐藏配置","Hide container capabilities for non-administrators":"对非管理员隐藏容器能力 (capabilities)","Hide custom stack":"隐藏自定义栈","Hide device mappings for non-administrators":"对非管理员隐藏设备映射","Hide for all users":"对所有用户隐藏","Hide internal authentication prompt":"隐藏内部身份验证提示","Hide password":"隐藏密码","Hide privileged mode for non-administrators":"对非管理员隐藏特权模式","Hide security-opt for non-administrators":"对非管理员隐藏 security-opt","Hide stack":"隐藏栈文件","Hide sysctl settings for non-administrators":"对非管理员隐藏 sysctl 设置","Hide the use of host PID 1 for non-administrators":"对非管理员隐藏使用主机 PID 1","Hide the use of Stacks for non-administrators":"对非管理员隐藏堆栈使用","Hides the 'Add with form' buttons and prevents adding/editing of resources via forms":"隐藏 '通过表单添加' 按钮，并防止通过表单添加/编辑资源","High Contrast":"高对比度","Home":"首页","Host":"主机","Host &gt":"主机 &gt","Host and filesystem":"主机和文件系统","Host and Filesystem":"主机和文件系统","Host Browser":"主机浏览","Host Details":"主机详情","Host overview":"主机概述","Host path is required":"主机设备路径不能为空","Host port":"主机端口","Hostname":"主机名","hostname":"主机名","Hostname is required.":"主机名是必需的。","Hostname of a S3 service":"S3 服务的主机名","Hostnames":"主机名","Hostnames associated to the ingress inside this namespace. Users will be able to expose and access their applications over the ingress via one of these hostname.":"与此namespace内的入口关联的主机名。 用户将能够通过这些主机名之一通过入口公开和访问他们的应用程序。","Hosts file entries":"Hosts 文件条目 (Hosts file entries)","HTTP route":"HTTP路由","I want any user with access to this environment to be able to manage this resource":"我希望任何有权访问此环境的用户都能够管理这个资源","I want any user with access to this resource to be able to manage this resource":"我希望所有有权访问此资源的用户都能够管理该资源","I want to create a network from a configuration":"我想从配置创建网络","I want to restrict the management of this resource to a set of users and/or teams":"我想把这个资源的管理限制在一组用户/用户组中","I want to restrict the management of this resource to administrators only":"我只想给管理员使用这个资源","I want to restrict the management of this resource to one or more of my teams":"我想将这个资源的管理限制为我的一个或多个团队","I want to this resource to be manageable by myself only":"我希望这个资源只能由我自己管理","I'll do it later":"我稍后再做","I/O stats are unavailable for this container.":"此容器的 I/O 读写统计不可用。","I/O usage (aggregate)":"I/O 读写统计 (聚合)","ID of the Azure Directory you wish to authenticate against. Also known as the Directory ID":"您希望用来认证的 Azure 目录的 ID。也称为目录 ID。","Identifier that will be used by Portainer to create an account for the authenticated user. Retrieved from the resource server specified via the Resource URL field":"Portainer 用来为已认证用户创建账户的标识符。通过资源 URL 字段指定的资源服务器获取。","If disabled, users must be created in Portainer beforehand.":"如果禁用，则必须事先在Portainer中创建用户。","If the backup is password protected, provide the password in order to extract the backup file, otherwise this field can be left empty.":"若备份受密码保护，请输入密码以解压备份文件，否则可留空。","If time zone is not set on edge agent then UTC+0 will be used.":"如果边缘 agent 未设置时区，则将使用 UTC+0。","If you can't select a project, make sure that registry feature is activated on it.":"如果您无法选择某个项目，请确保该项目已启用了 Container Registry 功能。","If you do not enter a password, Portainer will leave the current password unchanged.":"如果您不输入密码，Portainer 将保持当前密码不变。","Image":"镜像","image":"镜像","Image building in progress...":"镜像构建中...","Image Configuration":"镜像配置","Image configuration":"镜像配置","Image created":"镜像已创建","Image deleted":"镜像已删除","Image details":"镜像详情","Image is required":"镜像是必填项","image is required":"镜像是必填项","Image is required.":"镜像是必填项.","Image layers":"镜像层","Image list":"镜像列表","Image modification is disabled while service is updating.":"在更新服务时禁用镜像修改。","Image name is required.":"镜像名称是必填项。","Image successfully built":"镜像构建成功","Image successfully deleted":"镜像已成功删除","Image successfully downloaded":"镜像已成功下载","Image successfully pulled":"镜像拉取成功","Image successfully pushed":"已成功推送镜像","Image successfully removed":"镜像已成功删除","Image successfully tagged":"镜像已成功标记","Image Tag:":"镜像标签：","Image tags":"镜像标签","Image untagged":"镜像标签已移除","Image(s) successfully downloaded":"镜像已成功下载","Images":"镜像","images":"镜像","Images pruned":"镜像已清理","Images successfully uploaded":"镜像成功上传","Images uploading in progress...":"镜像上传中...","Import":"导入","Import an existing Kubernetes config.":"导入现有的 Kubernetes 配置文件 (Kubeconfig)。","Import image":"导入镜像","Import the kubeconfig file":"导入 kubeconfig 文件","Important notice":"重要提示","imported":"导入","In Header":"在请求头中","In order to manage a remote Kubernetes environment, please use the Agent or Edge agent options.":"要管理远程Kubernetes环境，请使用代理或Edge代理选项。","In Params":"在参数中","In progress...":"正在处理...","in the agent deployment. Check":"在代理部署过程中。请检查","in the Docker documentation":"Docker 官方文档","in the official Kubernetes documentation":"在 Kubernetes 官方文档","in your compose file as per":"请按照以下方式添加到你的 compose 文件中","in your remote cluster.":"Agent 将通过","Inactive":"未激活","Inactive Stacks":"未激活堆栈","Inactive stacks":"非活动堆栈","Include EDGE_INSECURE_POLL=1 in the script. Enable this if your Portainer instance uses a self-signed or untrusted certificate.":"在脚本中加入 EDGE_INSECURE_POLL=1。如果你的 Portainer 实例使用自签名或不受信任的证书，请启用此配置。","Index or UUID":"索引或 UUID","Indicate the path to the":"请指定以下内容的路径","Indicate the path to the Dockerfile within the tarball.":"指定 tarball 内 Dockerfile 的路径。","Indicate the path to the Dockerfile within the tarball/repository (ignored when using a Dockerfile).":"指定 tarball/仓库中 Dockerfile 的路径（使用直接指向 Dockerfile 的链接时忽略此项）。","Indicate the URL to the manifest.":"指明清单的 URL。","Info":"信息","Information":"信息","information about how to connect to an insecure registry":"Docker 官方文档","Ingress":"入口(Ingress)","ingress":"入口","Ingress class":"入口类","Ingress class name is required.":"入口类名称是必需的。","Ingress class type is required.":"入口类类型是必需的。","Ingress classes must be manually specified for each controller you want to use in the cluster. Make sure that each controller is running inside your cluster.":"必须为要在集群中使用的每个控制器手动指定入口类。 确保每个控制器都在您的集群内运行。","Ingress controller":"入口控制器","Ingress controller IP address not available yet":"入站控制器的IP地址尚不可用","Ingress selection is required.":"需要选择入口","Ingresses":"入口(Ingress)","inherited":"的访问权限继承自组访问权限。它们不能在环境级别被删除或修改，但可以被覆盖。","Init":"使用 Init 进程 (Init)","Initial download of Helm Charts can take a few minutes":"Helm Charts 的初始下载可能需要几分钟时间","Inspect":"检查","inspect":"检查","Instance count":"实例计数","Instance count is required":"实例计数是必填项","Instance count is required.":"实例计数是必填项.","Instance count must be greater than 0.":"实例计数必须大于0。","Instance URL":"GitLab 实例 URL","Interactive":"交互式","Interactive & TTY":"交互式与伪终端","Internal":"内部","Internal authentication mechanism":"内部认证机制","Internal communications inside the cluster only":"仅限集群内部的内部通信","Interval used by default by each Edge agent to check in with the Portainer instance. Affects Edge environment management and Edge compute features.":"默认情况下，每个 Edge 代理使用的时间间隔与 Portainer 实例签入。 影响Edge环境管理和Edge计算功能。","Interval used by this Edge agent to check in with the Portainer instance. Affects Edge environment management and Edge compute features.":"此Edge代理用于签入Portainer实例的时间间隔。影响Edge环境管理和Edge计算功能。","Invalid duration format. Use formats like 5m, 1h30m, 7d, or 300s":"时长格式无效。请使用 5m、1h30m、7d 或 300s 这类格式","Invalid OAuth state, try again.":"无效的 OAuth 状态，请重试。","Invalid type URL parameter.":"无效的类型 URL 参数。","Invalid URL":"URL 格式无效","IOPS available":"可用 IOPS","IP Address":"IP 地址","IP address":"IP 地址","IP range":"IP 范围","IPAM Driver":"IPAM 驱动","IPv4 Address":"IPv4 地址","IPV4 IP Range":"IPv4 IP 范围","IPV4 IPAM Gateway":"IPv4 网关","IPV4 IPAM Subnet":"IPv4 子网","IPV4 Network configuration":"IPV4 网络配置","IPv6 Address":"IPv6 地址","IPV6 IPAM Gateway":"IPv6 网关","IPV6 IPAM Subnet":"IPv6 子网","IPV6 Network configuration":"IPV6 网络配置","is not running!":"没有运行！","Isolated network":"隔离网络","item(s) selected":"所选项目","Items per page":"每页条数","Join a network":"加入网络","Join Network":"加入网络","Join network":"加入网络","Join token":"加入令牌 (Join token)","Joining network...":"正在加入网络...","Kernel Version":"内核版本","Kill":"强制终止","killed":"终止","Kompose":"将您的 Compose 清单转换为符合 Kubernetes 的清单。 请注意，目前并非所有 Compose 格式选项都受 Kompose 支持。","Kubeconfig":"Kubeconfig (配置文件)","Kubeconfig download is not available when Portainer is accessed via HTTP. Please use HTTPS":"通过 HTTP 访问 Portainer 时，无法下载 Kubeconfig。请使用 HTTPS。","Kubeconfig expiry":"Kubeconfig 过期时间","Kubeconfig file":"Kubeconfig 配置文件","KUBERNETES":"始终应用 Manifest","Kubernetes configuration":"Kubernetes 配置","Kubernetes features configuration":"Kubernetes 功能配置","Kubernetes manifest file":"Kubernetes manifest 文件","Kubernetes settings":"Kubernetes 设置","Kubernetes settings updated":"Kubernetes 设置已更新","Kubernetes via load balancer":"通过负载均衡器使用 Kubernetes","Kubernetes via node port":"通过节点端口使用 Kubernetes","KubeSolo (Edge)":"KubeSolo（边缘版）","Label":"显示标签","label":"标签","Label is required":"显示标签不能为空","Labels":"标签","Last 10 minutes":"最近10分钟","Last 4 hours":"最近4小时","Last day":"最近一天","Last hour":"最近1小时","Last output":"最后输出信息","Last sync":"上次同步","Last Update":"最后更新","Last updated":"最近更新","Last Used":"上次使用","Layer":"层","LDAP attribute which denotes the group membership.":"表示组成员身份的 LDAP 属性。","LDAP attribute which denotes the username.":"表示用户名的 LDAP 属性。","LDAP authentication":"LDAP 认证","LDAP configuration":"LDAP 配置","LDAP security":"LDAP 安全","LDAP Server":"LDAP 服务器","Leader":"设为负责人","Leaders":"负责人","leave empty for AWS S3":"使用 AWS S3 时请留空","Leave network":"退出网络","Leave Network":"离开网络","Leaving network...":"正在退出网络...","License is required":"许可为必填项","Licenses":"许可证","Light Theme":"浅色主题","Limited":"受限","Limits updated":"资源限制已更新","Lines":"行数","Linux environments. Rootless mode and other Linux distros may work, but aren't officially supported.":"Linux 环境。无 root 模式及其他 Linux 发行版可能可以运行，但不受官方支持。","List should map the mustache variables in the template file, if default value is empty, the variable will be required.":"列表应与模板文件中的 mustache 变量相对应；如果默认值为空，则该变量为必填项。","Load and unload kernel modules.":"加载和卸载内核模块。","Load balancer":"负载均衡器","load balancer port":"负载均衡器端口","Load balancer port number is required.":"负载平衡器端口号是必需的。","Load balancer port number must be inside the range 1-65535.":"负载均衡器端口号必须在范围内 1-65535.","Load balancer status":"负载均衡器状态：","Load balancers":"负载均衡器","Load variables from .env file":"从 .env 文件加载变量","loaded":"加载","Loading Portainer...":"正在加载 Portainer...","Loading storage information...":"正在加载存储信息...","Loading tags...":"加载标签...","Loading template...":"正在加载模板...","Loading total":"加载总计","Loading...":"加载中...","Local filesystem path is required":"本地文件系统路径是必填项","Local Kubernetes environment":"本地 Kubernetes 环境","Location":"位置","Lock memory (mlock(2), mlockall(2), mmap(2), shmctl(2)).":"锁定内存 (mlock(2), mlockall(2), mmap(2), shmctl(2))。","Log in":"登录","Log in to your account":"登录您的账户","Log out":"退出登录","Log viewer settings":"日志查看器设置","Logging":"日志驱动配置","Logging Driver":"日志驱动","Logging driver for service that will override the default docker daemon driver. Select Default logging driver if you don't want to override it. Supported":"将覆盖默认docker守护程序驱动程序的服务的日志记录驱动程序。如果不想覆盖默认日志记录驱动程序，请选择默认日志记录驱动程序。支持的日志驱动程序可以","Logging driver that will override the default docker daemon driver. Select Default logging driver if you don't want to override it. Supported logging drivers":"将覆盖默认 docker 守护程序驱动程序的日志记录驱动程序。 如果您不想覆盖它，请选择默认日志记录驱动程序。 支持的日志驱动程序","Logging driver that will override the default docker daemon driver. Select Default logging driver if you don't want to override it. Supported logging drivers can be found":"用于覆盖默认 Docker 守护进程驱动的日志驱动程序。如果不需要覆盖，请选择默认日志驱动程序。支持的日志驱动程序可在此处查看","logging drivers can be found":"在Docker文档","Login":"登录","Login banner is required when enabled":"启用后必须填写登录横幅","Login in progress...":"正在登录...","Login screen banner":"登录界面横幅","Login with GitHub":"使用 GitHub 登录","Login with Github":"使用GitHub登录","Login with Google":"使用 Google 登录","Login with Microsoft":"使用 Microsoft 登录","Login with OAuth":"使用 OAuth 登录","Logo":"图标 Logo","Logo url is required when enabled":"启用后必须填写 Logo URL","Logout":"退出登录","Logout in progress...":"正在注销...","Logout URL":"登出URL","Logs":"日志","logs":"日志","MAC Address":"MAC 地址","Mac Address":"Mac 地址","MacAddress":"MAC 地址","Macvlan configuration":"Macvlan 配置","Make arbitrary changes to file UIDs and GIDs (see chown(2)).":"随意更改文件的 UID 和 GID (参考 chown(2))。","Make arbitrary manipulations of process GIDs and supplementary GID list.":"随意操作进程 GID 及附加 GID 列表。","Make arbitrary manipulations of process UIDs.":"随意操作进程 UID。","Make socket broadcasts, and listen to multicasts.":"进行套接字广播，并监听多播。","Manage access":"管理访问权限","Manage registry access inside this environment":"在此环境中管理注册表访问","Manage the Docker environment where Portainer is running.":"管理运行Portainer的Docker环境。","Manage the Kubernetes environment where Portainer is running.":"管理运行Portainer的Kubernetes环境。","Managed by Git":"由 Git 管理","Management of this resource is restricted to a single user.":"这个资源的管理仅限于单个用户。","Manifest file path is required":": '必须填写 Manifest 文件路径'","Manifest path":"Manifest 路径","Manual network port publishing":"手动网络端口发布","Manually select Edge environments":"手动选择Edge环境","Map additional port":"映射更多端口","map additional port":"映射附加端口","map additional volume":"映射更多存储卷","Mark as system":"标记为系统","Marking this namespace as a system namespace will prevent non administrator users from managing it and the resources it contains. Are you sure?":"将此命名空间标记为系统命名空间将阻止非管理员用户管理它及其包含的资源。 你确定吗？","Marking this node as unschedulable will effectively cordon the node and prevent any new workload from being scheduled on that node. Are you sure?":"将此节点标记为不可调度将有效地封锁该节点并防止在该节点上调度任何新的工作负载。 你确定吗？","Maximum attempts to restart a given task before giving up (default value is 0, which means unlimited).":"放弃前重启给定任务的最大尝试次数（默认值为 0，表示无限制）。","Maximum CPU usage":"CPU 最大使用量","Maximum CPU usage per task":"每个任务的最大CPU使用率","Maximum instances":"最大实例","Maximum instances is required.":"最大实例数是必填项。","Maximum instances must be greater than minimum instances.":"最大实例数必须大于最小实例数。","Maximum memory usage per task (set to 0 for unlimited)":"每个任务的最大内存使用量（设置为0表示无限制）","Maximum number of tasks to be updated simultaneously (0 to update all at once).":"同时更新的最大任务数（0 表示一次更新）。","Maximum Retry Count":"最大重试次数","Mechanism":"机制","Member":"设为成员","MEMORY":"内存","Memory":"内存 (Memory)","Memory limit":"内存限制","Memory limit (MB)":"内存上限 (MB)","Memory limit is required.":"内存限制是必填项。","Memory reservation":"内存保留","Memory reservation (MB)":"内存预留 (MB)","Memory usage":"内存使用量","Metadata":"元数据","metrics server":"指标服务器","microsoft":"应用 ID","Microsoft Active Directory":"微软 Active Directory","Microsoft OAuth provider":"Microsoft OAuth 提供商","Migrate":"迁移","Migration in progress...":": '迁移中...'","Minimum CPU available on a node to run a task":"节点上运行任务可用的最小CPU数","Minimum instances":"最小实例","Minimum instances is required.":"最小实例数是必填项。","Minimum instances must be greater than 0.":"最小实例数必须大于0。","Minimum instances must be smaller than maximum instances.":"最小实例必须小于最大实例。","Minimum interval is 1m":"最小间隔为 1m","Minimum memory available on a node to run a task (set to 0 for unlimited)":"节点上可用于运行任务的最小内存（设置为0表示无限制）","Minimum password length is set":"最小密码长度在此处","Mode":"模式","Modify process capabilities.":"修改进程能力 (capabilities)。","more":"更多","More options":"更多选项","More settings":"更多设置","mount":"挂载","Mount path":"挂载路径","Mount point":"挂载点","mounted":"挂载","Mounted At":"安装位置","Mounts":"挂载","must be":"必须","My account":"个人设置","my-azure-registry":"例如 my-azure-registry","my-custom-registry":"例如 my-custom-registry","my-ecr-registry":"例如 my-ecr-registry","Name":"名称","name":"名称","Name (e.g var_name)":"变量名 (如 var_name)","Name is required":"名称是必填项","Name is required.":"名称是必填项。","Name must be unique":"名称必须唯一","Name should be unique":"环境名称必须唯一","Names":"名称","Namespace":"命名空间","Namespace successfully created":"Namespace 已成功创建","Namespace successfully removed":"Namespace 成功删除","Namespace successfully updated":"Namespace 成功更新","Namespaces":"&gt; 创建 namespace","Naming":"命名","need to add each node as an individual environment in Portainer. Adding just one node (we recommend the manager node) will allow Portainer to manage the entire cluster.":"在 Portainer 中将每个节点添加为独立环境。只需添加一个节点（我们建议添加管理节点），即可让 Portainer 管理整个集群。","Network":"网络","network":"网络","Network &amp; published ports":"网络 &amp; 已发布端口","Network details":"网络详情","Network List":"网络列表","Network list":"网络列表","Network options":"网络选项","Network Plugins":"网络插件","Network ports configuration":"网络端口配置","Network stats are unavailable for this container.":"此容器的网络统计不可用。","Network successfully created":"网络已成功创建","Network successfully removed":"网络已成功删除","Network usage (aggregate)":"网络流量统计 (聚合)","Networking":"联网","Networks":"网络","Networks &amp; ports":"网络 &amp; 端口","Networks pruned":"网络已清理","networks view":"网络视图","Never":"从不","New access token":"新访问令牌","New Environments":"新环境","New password":"新密码","New Portainer installation":"新安装 Portainer","New replica count":"新副本数","New version available":"有新版本可用","Newest":"最新","Next":"下一步","NFS Settings":"NFS 设置","NFS Version":"NFS 版本","No":"否","No application available.":"没有可用的应用程序。","No associated endpoint":"没有关联的端点","No associated environment":"无关联环境","No authorized users or teams.":"没有授权用户或团队。","No build output available.":"没有可用的构建输出。","No config available.":"没有可用的配置。","No configs associated to this service.":"没有与此服务关联的配置。","No container available.":"没有可用的容器。","No custom templates are available.":"没有可用的自定义模板。","No device available.":"没有可用的设备。","No disks available.":"没有可用的磁盘。","No environment available":"没有可用的环境","No environment available.":"没有可用的环境。","No environment groups found":": '未找到环境分组'","No environment type provided":"未提供环境类型","No environments available.":"没有可用的环境。","No environments options for the selected edge groups":"所选 edge 分组中没有可用的环境","No event available.":"没有可用的活动。","No expiry":"永不过期","No filter available.":"没有可用的过滤器。","No git sources available":"没有可用的 Git 资源库","No group available.":"没有可用的组。","No groups found":"未找到组","No groups found.":"未找到任何群组。","No groups match your search":"? '未找到匹配的分组'","No health status":"暂无健康检查状态","No helm charts available.":"没有 helm charts 可用.","No image available.":"没有可用的镜像。","No ingresses available.":"没有可用的入口。","No items available.":"暂无可用项目。","No logs available":"无可用日志","No logs available.":"没有可用的日志。","No namespace available.":"没有 namespace 可用。","No namespaces available.":"没有 namespaces 可用.","No network available.":"没有可用的网络。","No node available.":"没有可用的节点。","No options associated to this logging driver.":"没有与此日志记录驱动程序关联的选项。","No previous config to rollback to.":"没有以前要回滚到的配置。","No process available.":"没有可用的进程。","No profiles available.":"没有可用的Profile。","No projects available.":"没有可用的项目。","No registries available. Contact your administrator to create a container registry.":"没有可用的注册表。 请联系您的管理员以创建容器注册表。","No registries available. Head over":"没有可用的注册表。 在","No role available.":"没有可用的角色。","No rollback options available":"没有可用的回滚选项","No secret available.":"没有可用的secret。","No secrets associated to this service.":"没有与此服务相关的秘钥。","No server/client verification":"不进行服务端/客户端校验","No service available.":"没有可用的服务。","No snapshot available":"没有可用的快照","No sources found":"未找到相关来源","No stack available.":"没有可用的堆栈。","No storage option is available to persist data, contact your administrator to enable a storage option.":"没有存储选项可用于持久化数据，请联系您的管理员以启用存储选项。","No supported versions available":"没有可用的支持版本","No tag available.":"没有可用的标签。","No tags":"没有标签","No tags available":"无可用标签","No tags available.":"没有可用的标签。","No tags matching your filter.":"没有与您过滤匹配的标签。","No task available.":"没有可用的任务。","No task matching filter.":"没有任务匹配的筛选。","No team":"没有团队","No team available.":"没有可用的团队。","No team members.":"没有团队成员。","No templates available.":"暂无可用模板。","No untagged (dangling) images available to delete.":"没有可删除的无标签（悬空）镜像。","No unused images available to prune":"没有可清理的未使用镜像","No user available":"没有可用的用户","No user available.":"没有可用的用户。","No users found.":"未找到相应的用户。","No users or teams available.":"没有可用的用户或团队。","No users.":"没有用户。","No volume available.":"没有可用的存储卷。","No workflows found":"未找到工作流","Node":"节点","node":"节点","Node Browser":"节点浏览","Node Labels":"节点标签","Node name":"节点名","node port":"节点端口","Node port number must be inside the range 30000-32767.":"节点端口号必须在范围内 30000-32767.","Node stats":"节点统计","Node successfully bringed back":"节点成功恢复","Node successfully put in maintenance":"节点成功进入维护","Node successfully removed":"节点成功删除","Node successfully updated":"节点已成功更新","Node updated":"节点更新","Node updated successfully":"节点更新成功","NODES":"节点","Nodes":"节点","nodes":"节点","Nodes in the cluster":"集群节点数","None":"从不重启 (None)","None selected":"未选择环境","not":"无需","Not available":"不可用","not existing name":"该 URL 已经添加","Note":"说明信息","Note: Due to a limitation of libcompose, the name of the stack will be standardized to remove all special characters and uppercase letters.":"注意：由于libcompose的限制，栈名会被标准化，去掉所有特殊字符和大写字母。","Note: if you don't specify the tag in the image name,":"注意：如果您未在镜像名称中指定标签，","Note: non-administrator users who aren't in a team don't have access to any environments by default. Head over to the":"注意：非团队内的非管理员用户默认无权访问任何环境。请前往","Note: Officially supported cloud providers are Civo, Akamai Connected Cloud, DigitalOcean and Microsoft Azure (others are not guaranteed to work at present)":"注意：官方支持的云服务商包括 Civo、Akamai Connected Cloud、DigitalOcean 和 Microsoft Azure（目前不保证其他云服务商可正常运行）","Note: The profile will be created using the default properties.":"注意：Profile将使用默认属性创建。","Note: The recreate/duplicate/edit feature is currently disabled (for non-admin users) by one or more security settings.":"注意：重建/复制/编辑功能当前被一项或多项安全设置禁用（对于非管理员用户）。","Note: The recreate/duplicate/edit feature is currently hidden (for non-admin users) by one or more security settings.":"注意：重建/复制/编辑功能目前因一个或多个安全设置（对非管理员用户）被隐藏。","Note: you can click on the upload icon":"注意：您可以点击上传图标","Notifications":"通知","number":"例如 3","OAuth authentication":"OAuth 认证","OAuth Configuration":"OAuth 配置","oauth_client_secret":"应用密钥","of an existing Kubernetes cluster located on-premise or on a cloud platform. This will create a corresponding environment in Portainer and install the agent on the cluster. Please ensure:":"针对本地部署或云平台上已有的 Kubernetes 集群。此操作会在 Portainer 中创建对应的环境，并在该集群上安装代理。请确保满足以下条件：","of memory.":"内存。","official documentation":"官方文档","OK":"确定","Oldest":"最旧","On failure":"容器非正常退出时 (On failure)","On Failure":"故障时重启 (On Failure)","on nodes that match":"调度此应用程序","On-failure":"失败时","once":"一次","ONLY":"规则的节点上","Only display running tasks":"仅显示正在运行的任务","Only do this":"仅执行此操作","Only verify the server certificate":"仅校验服务端证书","Operation order on failure.":"失败时的操作命令。","Operational Control of all existing resources in an environment":"对环境中所有现有资源的运行控制","Operator":"操作员","option":"选项名 (option)","Option is required":"选项名不能为空","Option+F - Persistent search":"Option+F - 持续搜索：","Option+G - Jump to line":"Option+G - 跳转到行","Options":"驱动选项 (Options)","or":"或","or right-click -> Copy/Paste":"或右键点击 -> 复制/粘贴","or tags with":"或带有以下内容的标签","Order":"顺序","Organisation name":"机构名称","Organization name":"组织名称","Origin":"来源","Original Swarm ID is required":").rejects.toThrow('Original Swarm ID 是必填项')","Original Swarm ID is required to migrate a Swarm stack":"迁移 Swarm 堆栈需要原 Swarm ID","Orphaned":"孤立","OS Information":"操作系统信息","Other":"其他","other settings":"其他配置","OU Name":"组织单位 (OU)","our agent setup":"我们的 Agent 安装指南","our documentation":"我们的文档","Outdated":"过时","Output":"输出","Override":"自定义覆盖","Override default configuration":"覆盖默认配置","Override default socket path":"覆盖默认socket路径","Override Mandatory Access Control (MAC). Implemented for the Smack Linux Security Module (LSM).":"覆盖强制访问控制 (MAC) (针对 Smack Linux 安全模块实现)。","Override resource Limits.":"覆盖资源限制。","Owner":"所有者","Ownership":"所有权","page to assign environments and create groups.":"页面分配环境并创建分组。","Parent":"父镜像","Parent network card":"父网卡","Parent network card must be specified.":"必须指定父网卡。","Password":"密码","Password is required":"密码是必填项","Password is required.":"请输入密码。","Password Protect":"密码保护","Password protect":"密码保护","Password rules":"密码规则","Password successfully updated":"密码修改成功","Passwords must match":"两次输入的密码不一致","path":"路径","Path in container":"容器内挂载路径","path in container":"容器中的路径","Path is required":"路径是必填项","Path is required.":"路径是必需的。","path on disk":"磁盘路径","Path with namespace":"完整命名空间路径","Pause":"暂停","Paused":"已暂停","Payload":"负载","pending":"挂起","per instance":"每个实例","Perform a range of system administration operations.":"执行一系列系统管理操作。","Perform I/O port operations (iopl(2) and ioperm(2)).":"执行 I/O 端口操作 (iopl(2) 和 ioperm(2))。","Perform privileged syslog(2) operations.":"执行特权 syslog(2) 操作。","Perform various network-related operations.":"执行各种网络相关操作。","Persisted folder":"持久化文件夹","Persisted folders":"持久化文件夹","Persistence":"持久","Persistent search":"持续搜索：","Persisting data":"持久化数据","Personal Access Token":"个人访问令牌 (Personal Access Token)","placement constraint":"放置限制","Placement constraint not respected for that node.":"该节点不遵守放置约束。","Placement label not respected for that node.":"该节点不考虑放置标签。","placement preference":"放置偏好","Placement preferences":"Placement 首选项","Placement preferences and constraints":"放置首选项和约束","Placement rules":"放置规则","Platform":"平台","PlatformType":"平台","Please check build logs output":"请检查构建日志输出","Please create the initial administrator user.":"请创建初始管理员账户。","Please ensure your environment is correctly exposed. For help with installation vist":"请确保您的环境正确暴露。 如需安装帮助，请访问","Please enter a valid time interval.":"请输入有效的时间间隔。","Please fix the errors and try again.":"请修复错误后重试。","Please select a network":"请选择一个网络","Please update your password to a stronger password to continue using Portainer":"请将您的密码更改为更强密码以继续使用 Portainer","plus":"添加新标签","Pod successfully evicted":"Pod 成功驱逐","Podman 5":"Linux 环境下以 rootful（特权）模式运行的","Poll frequency":"轮询频率","Polling":"轮询间隔","Port":"端口","Port configuration":"端口配置","Port mapping":"端口映射","port mapping":"端口映射","Port mappings":"端口映射","Portainer agent":"Portainer 代理","Portainer API server":"Portainer API 服务器","Portainer API server URL":"Portainer API 服务器 URL","Portainer Business Edition":"Portainer 商业版","Portainer Community Edition":"Portainer 社区版","Portainer connects to Podman through Podman's":"Portainer 通过 Podman 的","Portainer documentation":"Portainer 文档","Portainer Edge agent":"Portainer Edge 代理","Portainer is connected to a worker node. Swarm management features":"Portainer 已连接到一个工作(Worker)节点。Swarm 管理功能将不可用。","Portainer is connected to a worker node. Swarm management features will not be available.":"Portainer已连接到工作节点。Swarm管理功能将不可用。","Portainer server URL":"Portainer服务器URL","Portainer tunnel address":"Portainer 隧道地址","Portainer user activity logs have a maximum retention of 7 days.":"Portainer 用户活动日志最长保留 7 天。","Portainer user authentication activity logs have a maximum retention of 7 days.":"Portainer用户身份验证活动日志的最大保留期为7天。","Portainer user authentication logs have a maximum retention of 7 days.":"Portainer 用户身份验证日志的最长保留期限为 7 天。","Portainer uses":"Portainer 使用","Portainer was unable to retrieve any metrics associated to that container. Please contact your administrator to ensure that the Kubernetes metrics feature is properly":"Portainer 无法检索与该容器关联的任何指标。 请联系您的管理员以确保正确配置 Kubernetes 指标功能。","Portainer was unable to retrieve any metrics associated to that node. Please contact your administrator to ensure that the Kubernetes metrics feature is properly configured.":"Portainer 无法检索与该节点关联的任何指标。 请联系您的管理员以确保正确配置 Kubernetes 指标功能。","Portainer will automatically assign a port if you leave the host port empty.":"如果主机端口为空，Portainer将自动分配端口。","Portainer will automatically expose all the keys of a configuration as environment variables. This behavior can be overriden to filesystem mounts for each key":"Portainer 将自动将配置的所有键公开为环境变量。 这种行为可以通过覆盖按钮覆盖到每个键的文件系统挂载。","Ports":"端口","Ports configuration":"端口配置","Prefix":"前缀","Prevent users from accessing the host filesystem through the host PID namespace.":"防止用户通过主机 PID 命名空间访问主机文件系统。","Preview of the file from git repository":"? '来自 Git 仓库的文件预览'","Previous":"上一步","Primary DNS Server":"首选 DNS 服务器","privacy policy":"隐私政策","Private":"私有","Privileged mode":"特权模式 (Privileged mode)","Processes":"进程列表","Profile successfully deleted":"配置文件已成功删除","Profile successfully updated":"配置文件已成功更新","Profiles":"简介","ProGet container registry":"ProGet 容器镜像仓库","ProGet registry details":"ProGet 镜像仓库信息","proget-registry":"例如 proget-registry","prometheus":"在您的集群中运行。","Protocol":"协议","Provide a new SSL Certificate to replace the existing one that is used for HTTPS connections.":"提供新的 SSL 证书以替换用于 HTTPS 连接的现有证书。","Provide a personal access token or password":"请提供个人访问令牌或密码","Provide an additional CA file containing certificate(s) for HTTPS connections to Helm repositories.":"请提供一份额外的 CA 文件，其中包含用于与 Helm 仓库建立 HTTPS 连接的证书。","Provider":"提供商","Provisioned bandwidth":"调配带宽","Provisioned IOPS":"预分配 IOPS","Prune":"清理未使用的镜像","Prune services":"引用服务","Prune services that are no longer referenced.":"清理不再被引用的服务。","Public":"公开","Public identifier of the OAuth application":"OAuth 应用的公共标识符","Public IP":"公网 IP / 域名","publicly available.":"公开可用。","publish a new network port":"发布新的网络端口","publish a new port":"发布一个新端口","Publish all exposed network ports to random host ports":"将容器所有公开的网络端口发布到随机主机端口","Publish all exposed ports to random host ports":"将所有暴露端口发布到随机主机端口","Publish mode":"发布模式","Publish this application via a HTTP route":"通过 HTTP 路由发布此应用程序","Publish this application via a load balancer":"通过负载均衡器发布此应用程序","Publish this application via a port on all nodes of the cluster":"通过集群所有节点上的端口发布此应用程序","Published Ports":"端口映射","Published ports":"已发布的端口","Publishing mode":"发布方式","Publishing the application":"发布应用程序","Pull and update application":"拉取和更新应用程序","Pull from registry":"从镜像仓库拉取","Pull image":"拉取镜像","Pull the image":"拉取镜像","Pull the latest manifest from git and redeploy the application.":"从git中拉取最新的清单并重新部署应用程序。","pulled":"拉取","Pulled and redeployed stack successfully":"已成功拉取并重新部署堆栈","Push to registry":"推送到镜像仓库","pushed":"推送","Quay account details":"Quay 账户信息","Quay container registry":"Quay 容器镜像仓库","Quick actions":"快捷操作","Quick Actions":"快捷操作","Quick Setup":"快速设置","Quota":"引用","Quotas can be set on each storage option to prevent users from exceeding a specific threshold when deploying applications. You can set a quota to 0 to effectively":"可以在每个存储选项上设置配额，以防止用户在部署应用程序时超过特定阈值。 您可以将配额设置为 0 以有效防止使用此namespace内的特定存储选项。","radio":"镜像仓库信息","Raise process nice value (nice(2), setpriority(2)) and change the nice value for arbitrary processes.":"提升进程优先级 nice 值 (nice(2), setpriority(2)) 并更改任意进程的 nice 值。","Rate":"速度","Re-pull image":"重新拉取镜像","Re-pull image and redeploy":"重新拉取镜像并重新部署","Read (Aggregate)":"读取 (聚合)","Read only":"只读","Read-only":"只读 (Read-only)","Read-only access of all resources in an environment":"对环境中所有资源的只读访问权限","Read-only access of assigned resources in an environment":"对环境中已分配资源的只读访问权限","Read-only user":"只读用户","Reader DN":"读取器 DN","Reboot":"重启","Reclaimed 0 B - the image layers may still be in use by other images, or are still in the Docker build cache.":"? '已释放 0 B - 镜像层可能仍被其他镜像使用，或仍在 Docker 构建缓存中。'","Recommended":"推荐","Recreate":"重新创建","Recreation in progress...":"正在重建...","Recurring Edge job":"重复 Edge 脚本","Redeploy":"重新部署","Redeploy from git repository":"从git仓库重新部署","Redeploy the applications":"重新部署应用程序","redeploy your container":"重新部署容器","Redeploying the application may cause a service interruption. Do you wish to continue?":"重新部署应用程序可能会导致服务中断。你想继续吗？","Redirect published routes to / in application":"将发布的路由重定向到/在应用程序中","Redirect URL":"重定向URL","Reducing the quota assigned to an \"in-use\" namespace may have unintended consequences, including preventing running applications from functioning correctly and potentially even blocking them from running at all.":"减少分配给“使用中”namespace的配额可能会产生意想不到的后果，包括阻止正在运行的应用程序正常运行，甚至可能完全阻止它们运行。","Ref":"分支/引用","Refer to the platform related command below to deploy the Edge agent":"参考下方对应平台的命令，在您的远程集群中部署边缘 Agent。","Refer to the platform related command below to deploy the Edge agent in your remote cluster.":"请参阅下面与平台相关的命令，以在远程群集中部署Edge代理。","reference normally the":"通常参考","Refresh":"刷新","Refresh page":"刷新页面","Refresh rate":"刷新频率","Refresh to see if this service has finished updated.":"刷新以查看此服务是否已完成更新。","Refreshing total":"正在刷新总计","Region":"区域 (Region)","Registries":"镜像仓库","Registries removed":"镜像仓库已删除","Registries successfully created":"镜像仓库创建成功","Registries View":"镜像仓库视图","Registry":"镜像仓库","Registry access":"注册表访问","Registry connection successful! You can now save the registry.":"镜像仓库连接成功！您现在可以保存该仓库。","Registry details":"镜像仓库详情","registry first.":"注册表。","Registry management":"镜像仓库管理","Registry provider":"镜像仓库提供商","Registry successfully created":"镜像仓库创建成功","Registry successfully removed":"注册表已成功删除","Registry successfully updated":"镜像仓库更新成功","Registry URL":"仓库 URL","registry view":"注册表视图","Reload custom template":"重新加载自定义模板","Reloading Page...":"重新加载页面...","Remind me later":"稍后提醒我","Remove":"删除","Remove all users":"移除全部用户","Remove config":"删除配置","Remove secret":"删除秘钥","Remove tag":"移除标签","Remove the image":"确认删除","Remove this volume":"移除此卷","Remove value":"删除value","removed":"删除","Removed template successfully":"已成功删除模板","Removing an image will also delete all associated tags. Are you sure you want to remove the selected image(s)?":"删除镜像将会同时删除其相关的标签。您确定要删除选中的镜像吗？","Removing or changing a label that is used might prevent applications from being scheduled on this node in the future. Do you wish to continue?":"删除或更改使用的标签可能会阻止应用程序将来在此节点上调度。 你想继续吗？","Rename":"重命名","Rename container":"重命名容器","renamed":"重命名","Renaming in progress...":"? '重命名中...'","Replace":"替换","Replicas":"复制","Replicated":"复制","Repo":"仓库","Repository":"Git 仓库","Repository reference":"仓库引用","Repository reference name is required":"必须填写仓库引用名","Repository URL":"仓库 URL","Repository URL is required":"存储库 URL 是必填项","Repository URL is required.":".required('存储库 URL 是必填项。')","requested size":"要求的大小","Require a note on applications":"要求应用必须包含备注","required for CUDA and OpenCL applications":"CUDA 和 OpenCL 应用程序所需","required for leveraging X11 display":"利用 X11 显示输出所需","required for running 32-bit applications":"运行 32 位应用程序所需","required for running OpenGL and Vulkan applications":"运行 OpenGL 和 Vulkan 应用程序所需","required for using nvidia-smi and NVML":"使用 nvidia-smi 和 NVML 所需","required for using the Video Codec SDK":"使用视频编解码 SDK 所需","Required TLS files":"所需的 TLS 文件","required-if-no-default-value":"此字段是必填项","Reset all changes":"重置所有更改","Reset changes":"重置更改","resized":"调整大小","Resource assignment":"资源分配","Resource group":"资源组","Resource groups":"资源组","Resource limits":"资源限制","Resource limits &amp; reservations":"资源限制 &amp; 保留","Resource reservation represents the total amount of resource assigned to all the applications deployed inside this namespace.":"资源预留表示分配给此命名空间内部署的所有应用程序的资源总量。","Resource reservations":"资源预留","Resource reservations are applied per instance of the application.":"每个应用程序实例都应用资源预留。","Resource URL":"资源URL","Resources":"资源限制 (Resources)","Resources & Placement":"资源 & Placement","Resources and Metrics":"资源和指标","Restart":"重启","Restart condition":"重启条件","Restart delay":"重启延迟","Restart max attempts":"重新启动最大尝试次数","Restart policies":"重启策略","Restart policy":"重启策略","Restart Policy":"重启策略 (Restart Policy)","Restart policy updated":"重启策略已更新","Restart window":"重启窗口","restarted":"重启","Restarting":"重启中","Restore Portainer":"恢复 Portainer","Restore Portainer from backup":"从备份恢复 Portainer","Restoring Portainer...":"正在恢复 Portainer...","Restrict access to the default namespace":"限制对默认namespace的访问","Restricted":"受限","Result":"结果","Resume":"恢复","Retrieve from S3":"从 S3 获取","Retrieve projects":"获取项目列表","Retry":"重试","return":"未使用","return _.capitalize(value)":"success: '成功'","Role":"角色","Role management":"角色管理","Roles":"角色","Rollback":"回滚","Rollback in progress...":"正在回滚...","Rollback service":"回滚服务","Rollback the service":"回滚服务","Rollback to previous configuration":"回滚到以前的配置","Rolling back the application to a previous configuration may cause a service interruption. Do you wish to continue?":"将应用程序回滚到以前的配置可能会导致服务中断。你想继续吗？","Root directory":"根目录","Root Domain":"根域名","Route is required.":"路线是必需的。","Run one or multiple instances of this container":"运行此容器的一个或多个实例","running":"运行中","Running":"运行中","Running (Paused)":"运行中 (已暂停)","running in rootful (privileged) mode on":"以 rootful（特权）模式运行于","running the Portainer Agent":"运行 Portainer Agent","Runtime":"运行环境 (Runtime)","Runtime & resources":"运行环境与资源限制","Runtime & Resources":"运行 & 资源","rx":"接收 (RX)","RX on eth0":"接收 (RX)","S3 backup settings saved successfully":"S3 备份设置保存成功","S3 Compatible Host":"S3 兼容主机","S3 compatible host":"S3 兼容主机","Save":"保存","Save application settings":"保存应用设置","Save backup settings":"保存备份设置","Save configuration":"保存配置","Save Helm repository":"保存 Helm 仓库","Save Kubernetes settings":"保存 Kubernetes 设置","Save settings":"保存设置","Save SSL settings":"保存 SSL 设置","Save stack settings successfully":"成功保存堆栈设置","Saved":"已保存","Saved settings successfully":"保存设置成功","Saving":"保存中","Saving configuration...":"保存配置中...","Saving Helm repository...":"正在保存 Helm 仓库...","Saving in progress...":"正在保存...","Saving settings...":"正在保存设置...","Saving...":"正在保存...","Scale":"规模","Schedule automatic backups":"设置自动备份计划","Schedule date":"预定日期","Schedule date & time":"计划日期和时间","Schedule this application":"在匹配","Schedule this application on nodes that match the rules if possible":"如果可能，在匹配规则的节点上调度此应用程序","Scheduled Time & Date":"计划时间和日期","Scheduled time is required":"计划时间为必填项","Schedules successfully removed":"计划移除成功","Scheduling":"调度","Scheduling mode":"调度模式","Scheduling Mode":"调度模式","Scope":"作用域","Scopes":"范围","Search":"搜索","Search by name, group, tag, status, URL...":"按名称、组、标签、状态、URL 搜索...","Search environments...":"搜索环境...","Search image on Docker Hub":"在 Docker Hub 上搜索镜像","Search input":"搜索输入框","Search...":"搜索...","Secondary DNS Server":"备用 DNS 服务器","Secret":"保密字典(Secret)","Secret details":"秘钥详情","Secrets":"密钥","Secrets list":"Secrets 列表","secure registry":"安全镜像仓库 (HTTPS)","Security":"安全","Security Option":"安全选项","Security option is required":"安全选项不能为空","Security settings":"安全设置","SecurityOpt":"安全选项 (SecurityOpt)","See what's new":"查看新增内容","Select a category":"选择一个类别","Select a config":"选择配置","Select a configuration network.":"选择配置网络。","Select a container":"选择网络","Select a custom template":"选择自定义模板","Select a custom template to deploy as a stack":"选择要作为堆栈部署的自定义模板","Select a driver":"选择一个驱动","Select a file":"选择一个文件","Select a hostname":"选择主机名","Select a network":"请选择网络","Select a private key file, commonly a key, or pem file.":"请选择私钥文件，通常为 key 或 pem 格式的文件。","Select a secret":"选择secret","Select a source":"选择一个资源库","Select a team":"选择一个团队","Select a type":"选择类型","Select a user":"选择用户","Select a user to show associated access and role":"选择一个用户以显示关联的访问权限和角色","Select a volume":"请选择存储卷","Select all":"全选","Select an environment":"选择一个环境","Select an ingress":"选择入口","Select an X.509 certificate file, commonly a crt, cer or pem file.":"请选择 X.509 证书文件，通常为 crt、cer 或 pem 格式的文件。","Select date from calendar":"从日历中选择日期","Select environments to add to this group.":"选择要添加到该分组的环境。","Select file":"选择文件","Select files":"选择文件","Select Group(s)":"选择组","Select groups of Edge environments to update":"选择要更新的 Edge 环境分组","Select how you want to deploy your application inside the cluster.":"选择您希望如何在集群内部署应用程序。","Select how you want to publish your application.":"选择您希望如何发布您的应用程序。","Select namespaces":"选择 namespaces","Select one or more groups":"选择一个或多个组","Select one or more team leaders":"选择一名或多名团队负责人","Select one or more users and/or teams":"选择一个或多个用户和/或团队","Select one or multiple group(s)":"选择一个或多个分组","Select registries":"选择注册表","Select tags...":"选择标签...","Select team leader(s)":"选择团队负责人","Select the nodes where you want to deploy the local configuration":"选择要部署本地配置的节点","Select the project's registries you want to manage. Portainer will create one registry for each selected project.":"请选择您想要管理的项目的镜像仓库。Portainer 将为每个选中的项目创建一个镜像仓库。","Select user(s) and/or team(s)":"选择用户/或团队","Select value":"选择value","Select which storage options will be available for use when deploying applications. Have a look at your storage driver documentation to figure out which access":"选择部署应用程序时可以使用的存储选项。 查看您的存储驱动程序文档，以确定要配置的访问策略以及是否支持卷扩展功能。","Select your environment(s)":"选择您的环境","Select...":"请选择...","selected":"已选中","Selected file has invalid extension.":"所选文件的扩展名无效。","Selected registries":"选择注册表","Selected tags":"选定标签","Server Type":"服务器类型","Server Version:":"服务器版本：","Service":"服务","service":"服务","Service Account":"服务帐户","Service Account Password":"服务帐户密码","Service details":"服务详情","Service labels":"服务标签","Service list":"服务列表","Service logs":"服务日志","Service port":"服务端口","Service specification":"服务规格","Service successfully created":"服务创建成功","Service successfully deleted":"服务已成功删除","Service successfully removed":"服务已成功删除","Service successfully rolled back":"服务回滚成功","Service successfully scaled":"服务已成功扩展","Service successfully updated":"服务已成功更新","Service updated":"服务已更新","Service webhook":"网络钩子服务","Services":"服务","services":"服务","Session lifetime":"会话生命周期","set by an image.":"由图像设置。","Set file capabilities.":"设置文件能力。","Set system clock (settimeofday(2), stime(2), adjtimex(2)); set real-time (hardware) clock.":"设置系统时钟 (settimeofday(2), stime(2), adjtimex(2))；设置实时 (硬件) 时钟。","Set the FS_APPEND_FL and FS_IMMUTABLE_FL i-node flags.":"设置 FS_APPEND_FL 和 FS_IMMUTABLE_FL i-node 标志。","Set up Edge Compute":"设置边缘计算 (Edge Compute)","Set up new environments":"搭建新环境","Settings":"设置","Settings &gt; General":"设置 &gt; 常规","Settings > General":"设置 > 通用","Settings changed since last deploy":"自上次部署以来设置已更改","Settings updated":"设置已更新","Setup":"功能设置","Setup token":"设置令牌 (Setup token)","setup token FAQ":"设置令牌常见问题 (FAQ)","Setup token is missing or invalid. Find the current token in the Portainer server logs.":"设置令牌缺失或无效。请在 Portainer 服务端日志中查找当前令牌。","Shared":"共享","Shared access policy":"共享访问策略","Shared access policy configuration required":"需要共享访问策略配置","Shared Credentials":"共享凭据","Shared memory size":"共享内存大小 (Shared memory size)","Shift+Enter - Find previous":"Shift+Enter - 查找上一个","Shift+Insert - Paste":"Shift+Insert - 粘贴","Show":"显示","Show / Hide Columns":"显示 / 隐藏列","Show advanced options":"显示高级选项","Show all orphaned stacks":"显示所有孤立堆栈","Show container templates":"显示容器模板","Show for all users":"对所有用户显示","Show GPU in the UI":"在 UI 中显示 GPU","Show image up to date indicators for Stacks, Services and Containers":"为堆栈、服务和容器显示镜像最新指标","Show system resources":"显示系统资源","Show the list of users and groups that match the Portainer search configurations.":"显示与 Portainer 搜索配置匹配的用户和组列表。","Showed running processes for container":"显示容器的运行进程","Showing":"正在显示","Showing GPU in the UI is currently only available with Docker Standalone and is limited to NVIDIA graphics cards.":"在 UI 中显示 GPU 目前仅支持 Docker 独立环境，并限于 NVIDIA 显卡。","Showing:":"正在显示：","Shutdown":"关闭","Sign in":"登录","Simple mode":"简单模式","Single Sign-On":"单点登录","Size":"大小","Size is required.":"大小是必需的。","Size of /dev/shm (":"/dev/shm 的大小（","Skip":"跳过","Skip the verification of the server TLS certificate. Not recommended on unsecured networks.":"跳过服务器 TLS 证书的验证。不建议在不安全的网络上使用。","Skip TLS Verification":"跳过 TLS 验证","Skip verification of server certificate":"跳过验证服务器证书","Snapshot interval":"快照间隔 (Snapshot interval)","Snapshot removed":"快照已删除","Snapshot successfully created":"快照创建成功","Snapshot successfully removed":"快照已成功删除","Socket path":"Socket 路径","Some registries you removed might be used by one or more applications inside this environment. Removing the registries access could lead to a service interruption for these applications.":"您删除的某些注册表可能会被此环境中的一个或多个应用程序使用。 删除注册表访问可能会导致这些应用程序的服务中断。","Sort":"排序","Sort By":"排序","SORT BY:":"排序方式：","Source":"凭据来源","Source is required":"必须填写资源库","Source is required.":"源是必填项。","Source Name":"源名称","Sources":"资源仓库","Space-separated list of scopes the OAuth provider requires to return information about the authenticated user (for example, openid profile email). The required scopes depend on your provider; refer to your OAuth provider documentation.":"OAuth 提供商要求返回认证用户信息的以空格分隔的作用域列表（例如，openid profile email）。需要的作用域取决于您的提供商；请参阅您的 OAuth 提供商文档。","specified, will use the default":"指定，将使用默认的","Specify a reference of the repository using the following syntax":"使用以下语法指定仓库的引用：分支为","Specify a reference of the repository using the following syntax: branches with":"请使用以下语法指定仓库的引用：分支需满足","Specify a time-frame during which GitOps updates can occur in this environment.":"指定在此环境中可以进行 GitOps 更新的时间段。","Specify how the data will be used across instances.":"指定如何跨实例使用数据。","Specify the policy associated to the placement rules.":"指定与放置规则关联的策略。","Specify the URL to a Dockerfile, a tarball or a public Git repository (suffixed by":"指定指向 Dockerfile、tarball 或公共 Git 仓库的 URL（后缀为","SSL certificate":"SSL 证书","SSL/TLS certificate":"SSL/TLS 证书","SSL/TLS private key":"SSL/TLS 私钥","Stack":"堆栈","stack":"栈","Stack created":"栈创建成功","Stack creation":"堆栈创建","Stack deployed successfully":"堆栈部署成功","Stack details":"堆栈详情","Stack duplication / migration":"堆栈复制 / 迁移","Stack file content is required":"堆栈文件内容是必填项","Stack file content must not be empty":"堆栈文件内容不能为空","Stack file is required":"堆栈文件是必填项","Stack ID is required":"堆栈 ID 是必填项","Stack name (optional for migration)":"堆栈名称（迁移时可选）","Stack name is required":"堆栈名称是必填项","Stack name is required for duplication":"复制需要堆栈名称","Stack name is required when renaming":"重命名时堆栈名称是必填项","Stack settings saved but redeploy failed":"堆栈设置已保存，但重新部署失败","Stack settings saved successfully":"堆栈设置保存成功","Stack successfully associated":"堆栈关联成功","Stack successfully created":"堆栈创建成功","Stack successfully deployed":"堆栈部署成功","Stack successfully duplicated":"堆栈复制成功","Stack successfully migrated":"notifySuccess('堆栈迁移成功', name || stack.Name)","Stack successfully removed":"堆栈删除成功","stack.env file operation":"stack.env 文件操作","Stacks":"堆栈","stacks":"堆栈","Stacks list":"堆栈列表","Standalone":"独立","Standalone / Podman":"独立容器 / Podman","standard":"标准","Standard user":"完全控制环境中分配的资源","Standard user (Default)":"标准用户（默认）","Start":"启动","Start this stack":"启动此堆栈","Start time":"启动时间","Start Wizard":"启动向导","start-first":"先开始","started":"开始","Starting":"启动中","State":"状态","State Message":"状态消息","Statically assigned teams":"静态分配的团队","Stats":"统计","stats":"状态统计","Status":"状态","STIME":"开始时间","Stop":"停止","Stop grace period":"停止宽限期","Stop this stack":"停止此堆栈","stop-first":"先停止","Stopped":"已停止","storage":"存储","Storage":"存储","Storage Driver":"存储驱动","Store in S3":"存储在 S3","Storidge":"集群监控","Strategy":"策略","Strong password":"强密码","Subnet":"子网","Subscription":"订阅","subscription is required":"订阅是必填项","Subscriptions":"订阅","Success":"成功","Successfully reached metrics API":"成功达到指标 API","Successfully updated application settings.":"应用程序设置更新成功。","Summary":"概要","Support":"支持","Supported Podman configurations":"查看支持的 Podman 配置","Supports Policies":"支持策略","Swarm":"Swarm 集群","Swarm ID is required":").rejects.toThrow('Swarm ID 是必填项')","Swarm ID is required to duplicate a Swarm stack":"复制 Swarm 堆栈需要 Swarm ID","Swarm Stack":"Swarm 栈","Swarm visualizer":"群集可视化","Switch to advanced mode to copy & paste multiple variables":"切换到高级模式以复制和粘贴多个变量","Switch to simple mode to define variables line by line, or load from .env file":"切换到简单模式以逐行定义变量，或从 .env 文件加载","Syncing":"正在同步","Sysctls":"内核参数 (Sysctls)","System":"系统","system":"系统","System resources are hidden, this can be changed in the table settings.":"系统资源被隐藏，这可以在表设置中更改。","System Theme":"跟随系统","Table settings":"表格设置","tag":"标记镜像","Tag":"标记","Tag management":"标签管理","Tag must be specified otherwise Portainer will pull all tags associated to the image.":"必须指定标签，否则 Portainer 将拉取与该镜像关联的所有标签。","Tag successfully created":"标签创建成功","Tag successfully deleted":"标记已成功删除","Tag successfully removed":"标签移除成功","Tag the image":"标记镜像","Tags":"标签","target":"目标","Target":"目标","Target CPU usage":"目标CPU使用率","Target CPU usage is required.":"需要目标CPU使用率。","Target CPU usage must be greater than 0.":"目标CPU使用率必须大于0。","Target CPU usage must be smaller than 100.":"目标CPU使用率必须小于100。","Target CPU utilization percentage is required.":"目标 CPU 利用率百分比是必填项。","Target environment must be selected":"必须选择目标环境","Target environments":"目标环境","Target is required.":"目标是必填项。","Task":"任务","Task details":"任务详情","Tasks":"任务","Team":"团队","team":"团队","Team details":"团队详情","Team members":"团队成员","Team membership":"团队成员","Team Role":"团队角色","Team successfully added":"团队添加成功","Team successfully created":"团队成功创建","Team successfully removed":"团队已成功删除","Teams":"团队","Teams management":"团队管理","Teams successfully removed":"团队删除成功","Teams view":"团队管理","Template":"模板","Template created":"模板创建成功","Template deleted":"模板已删除","Template file content must not be empty":"模板文件内容不能为空","Template is required":"模板是必填项","Template is required.":"模板是必填项。","Template updated successfully":"模板更新成功","Template Variables":"模板变量","Templates":"应用模板","Templates allow deploying any kind of Kubernetes resource":"模板允许部署任何类型的 Kubernetes 资源 (Deployment, Secret, ConfigMap...)","Tenant ID":"租户 ID","Tenant ID is required":"租户 ID是必填项","Test":"测试","Test connection":"测试连接","Test connectivity":"测试连通性","Test login":"测试登录","Testing":"测试中","Testing connection...":"正在测试连接...","Testing connectivity...":"测试连通性中...","Text":"文本 (Text)","The autoscaler will ensure enough instances are running to maintain an average CPU usage across all instances.":"自动缩放器将确保有足够多的实例在运行，以维持所有实例的平均 CPU 使用率。","The backup has successfully been restored":"备份已成功恢复","The base URL of the ProGet registry":"ProGet 镜像仓库的基础 URL","The base URL of the ProGet registry.":"ProGet 镜像仓库的基础 URL。","The container is not running.":"容器未在运行。","The default team option will be disabled when automatic team membership is enabled":"启用自动团队成员资格后，默认团队选项将被禁用","The default team will be assigned when the user does not belong to any other team":"当用户不属于任何其他团队时，将分配","The default value is":"默认值为","The distinguished name of the element from which the LDAP server will search for groups.":"LDAP 服务器将从中搜索组的元素的专有名称。","The distinguished name of the element from which the LDAP server will search for users.":"LDAP 服务器将从中搜索用户的元素的专有名称。","the Edge Agent is recommended":"推荐使用边缘 Agent (Edge Agent)","The environment must be":"环境必须","The export may take several minutes, do not navigate away whilst the export is in progress.":"导出可能需要几分钟的时间，在导出过程中请勿离开。","The following storage option(s) do not support concurrent access from multiples instances":"以下存储选项不支持从多个实例进行并发访问：","The Hosts file has no extra entries.":"Hosts文件没有额外的条目。","The image name must be unique":"镜像名称必须唯一","The image name must consist of between 2 and 255 lowercase alphanumeric characters, '.', '_', or '-' (e.g. 'my-name', or 'abc-123').":"镜像名称必须由 2 到 255 个小写字母、数字、 '.'、'_' 或 '-' 组成（例如 'my-name' 或 'abc-123'）。","The interactive-flag is not set. You might not be able to use the console properly.":"未设置交互式标志 (-i)。您可能无法正常使用控制台。","The kubeconfig is self-contained - including any required credentials.":"kubeconfig 是自包含的，包含所有所需的凭据。","The LDAP search filter used to select group elements, optional.":"用于选择组元素的 LDAP 搜索过滤器，可选。","The LDAP search filter used to select user elements, optional.":"用于选择用户元素的 LDAP 搜索过滤器，可选。","The new container may fail to start if the image is changed, and settings from the previous container aren't compatible. Common causes include entrypoint, cmd or":"如果镜像发生变更，且旧容器的设置与新镜像不兼容，新容器可能会无法启动。常见原因包括入口点（entrypoint）、命令（cmd）或","The password must be at least":"密码长度不得少于","The password must be at least 8 characters long":"密码长度必须至少为 8 个字符","The placement component helps you understand whether or not this application can be deployed on a specific node.":"placement组件帮助您了解此应用程序是否可以部署在特定节点上。","The Portainer Server will initiate connections to the remote environment. The agent on the remote environment must be accessible from the Portainer server environment.":"Portainer 服务端将主动向远程环境发起连接。必须确保从 Portainer 服务端环境能够访问远程环境中的 Agent。","The remote environment will initiate connections to the Portainer":"远程环境将主动向 Portainer 服务端发起连接，并能够按需开启安全隧道以进行实时交互。必须确保从边缘 Agent 环境能够访问 Portainer 服务端。","The remote environment will initiate connections to the Portainer server, with the ability to open a secure on-demand tunnel for real-time interaction. The Portainer server must be accessible from the Edge Agent environment.":"远程环境将发起与 Portainer 服务器的连接，并能够根据需要打开安全隧道以实现实时交互。Portainer 服务器必须可从边缘代理（Edge Agent）环境访问。","The remote environment will initiate connections to the Portainer server, without the ability to open a real-time tunnel. The Portainer server must be accessible from the Edge Agent environment.":"远程环境将主动向 Portainer 服务端发起连接，但无法开启实时隧道。必须确保从边缘 Agent 环境能够访问 Portainer 服务端。","The repository URL must be a valid URL (localhost cannot be used)":"仓库 URL 必须为有效 URL（不可使用 localhost）","the required information on how to connect an Edge agent to this environment will be available after environment creation.":"创建环境后，将提供有关如何将 Edge 代理连接到此环境的所需信息。","The selected user does not have access to any environment(s)":"所选用户无权访问任何环境","The selected user does not have access to any environments.":"所选用户无权访问任何环境。","The storage or access policy used for persisted folders cannot be used with this option":"用于持久化文件夹的存储或访问策略不能与此选项一起使用","The team leader feature is disabled as external":"由于当前启用了带有团队同步的外部身份验证，团队负责人功能已被禁用。","The TTY-flag is not set. You might not be able to use the console properly.":"未设置 TTY 标志 (-t)。您可能无法正常使用控制台。","The uploaded tar file contained multiple images. The provided tag therefore has been ignored.":"上传的 tar 文件包含多个镜像。因此，提供的标签已被忽略。","The URL of the ProGet registry including the Feed name":"包含 Feed 名称的 ProGet 镜像仓库 URL","The users created by the automatic provisioning feature can be added to a default team on creation.":"通过自动配置功能创建的用户可以在创建时添加到默认团队。","Theme":"主题","There are no container labels for this service.":"此服务没有容器标签。","There are no environment variables for this service.":"此服务没有环境变量。","There are no labels for this node.":"此节点没有标签。","There are no labels for this service.":"此服务没有标签。","There are no mounts for this service.":"此服务没有挂载。","There are no placement constraints for this service.":"此服务没有放置限制。","There are no placement preferences for this service.":"此服务没有放置偏好。","There are no rollback options available for your selected groups(s)":"所选分组没有可用的回滚选项","There is an error in the yaml syntax":"yaml 语法有错误","There is an error in the yaml syntax: YAMLSyntaxError: Document contains trailing content not separated by a ... or --- line":"YAML 语法存在错误：YAMLSyntaxError：文档包含未通过 ... 或 --- 行分隔的尾随内容","There was an issue connecting to edge agent via tunnel. Click 'Retry' below to retry now, or wait 10 seconds to automatically retry.":"通过隧道连接到边缘 Agent 时出现问题。点击下方的“重试”立即重试，或等待 10 秒后自动重试。","These are legacy options that don't support edge features or policy management. For most use cases,":"这些是旧版选项，不支持边缘功能或策略管理。对于大多数用例而言，","These features are only available for an Agent enabled environments.":"这些功能仅适用于启用了代理的环境。","These reservations would exceed the resources currently available in the cluster.":"这些预留将超过集群中当前可用的资源。","These values will be applied to the container when deployed":"这些环境变量将在容器部署时生效并注入容器中","These values will be used as substitutions in the stack file":"这些值将用作堆栈文件中的替换","This action will deploy a new instance of this stack on the target environment, please note that this does NOT relocate the content of any persistent volumes that may be attached to this stack.":"此操作将在目标环境上部署此堆栈的新实例，请注意，这不会重新定位可能附加到此堆栈的任何持久卷的内容。","This action will remove all configurations associated to your environment(s). Continue?":"此操作将删除与所选环境关联的所有配置。是否继续？","This allows managing of GPUs for container/stack hardware acceleration via the Portainer UI.":"这允许通过 Portainer UI 管理 GPU，用于容器/堆栈的硬件加速。","This allows you to group your applications/workloads into a single ‘stack’, and then view or delete an entire stack. If disabled, stacks functionality will not show in the UI.":"此功能允许您将应用/工作负载分组为单个“栈”，然后查看或删除整个栈。如果禁用，UI 中将不再显示栈功能。","This application can only be scheduled on a node where the label":"此应用程序只能安排在标签","This application can only be scheduled on nodes respecting one of the following labels combination":"此应用程序只能在与以下标签组合之一相关的节点上调度：","This application does not have an autoscaling policy defined.":"此应用程序未定义自动缩放策略。","This application has no persisted folders.":"此应用程序没有持久文件夹。","This application is exposed through a service of type":"此应用程序通过类型的服务公开","This application is missing a toleration for the taint":"此应用程序缺少对污点的容忍度","This application is not exposing any port.":"此应用程序未公开任何端口。","This application is not using any environment variable or configuration.":"此应用程序未使用任何环境变量或配置。","This application will reserve the following resources":"此应用程序将保留以下资源：","This application would exceed available resources. Please review resource reservations or the instance count.":"此应用程序将超过可用资源。请查看资源保留或实例计数。","This application would exceed available resources. Please review resource reservations or the maximum instance count of the auto-scaling policy.":"此应用程序将超过可用资源。请查看资源保留或自动缩放策略的最大实例数。","This container has a health check":"该容器配置了健康检查","This feature allows you to deploy any kind of Kubernetes resource in this environment (Deployment, Secret, ConfigMap...).":"此功能允许您在此环境中部署任何类型的 Kubernetes 资源（Deployment、Secret、ConfigMap...）。","This feature allows you to duplicate or migrate this stack.":"此功能允许您复制或迁移此堆栈。","This feature allows you to re-associate this stack to the current":"此功能允许您将此堆栈重新关联到当前环境。","This feature allows you to reassociate this stack to the current environment.":"此功能允许您将此堆栈重新关联到当前环境。","This feature is currently disabled and must be enabled by an administrator user.":"此功能当前已禁用，必须由管理员用户启用。","This feature is experimental.":"此功能是实验性的。","This field format is invalid.":"此字段格式无效。","This field is required":"此字段是必填项","This field is required.":"此字段是必填项。","This field must consist of lower case alphanumeric characters or '-', start with an alphabetic":"This 字段必须由小写字母数字字符或“-”组成，以字母开头","This field must consist of lower case alphanumeric characters, '_' or '-' (e.g. 'my-name', or 'abc-123').":"此字段必须由小写字母数字字符组成, '_' 或 '-' (例如 'my-name', or 'abc-123').","This hides the option in any registry dropdown prompts but does not prevent a user from deploying anonymously from Docker Hub directly via YAML. Note: Docker Hub (anonymous) will continue to show as the ONLY option if there are NO other registries available to the user.":"这会在所有注册表下拉提示中隐藏该选项，但不会阻止用户直接通过 YAML 从 Docker Hub 匿名部署。注意：如果用户没有其他可用的注册表，Docker Hub（匿名）仍将显示为唯一选项。","This hostname is already used.":"此主机名已被使用。","This ingress class is already defined.":"这个入口类已经定义。","This interval does not apply to edge stacks — it only applies to regular stacks.":"此间隔不适用于边缘堆叠，仅适用于常规堆叠。","This is a beta feature.":"这是一个测试版功能。","This is the generated equivalent of the '--gpus' docker CLI parameter based on your settings.":"这是根据您的配置生成的等效 '--gpus' Docker 命令行参数。","This is the only administrator. Make another user an administrator before removing this role.":"这是唯一的系统管理员。在移除此角色之前，请先将另一位用户设为系统管理员。","This is the URL that edge agents will use to reach":"这是边缘 Agent 用于访问此 Portainer 实例的 URL。它已通过浏览器预填 —— 请确认该地址在您的 Agent 运行环境中是可访问的。稍后您可以在","This label is already defined.":"此标签已定义。","This name is been used, please try another one":"此名称已被使用，请尝试另一个","This port is already used.":"此端口已被使用。","This removes cached build layers that are no longer in use. Future builds may take longer until the cache is rebuilt.":"这会移除不再使用的缓存构建层。未来的构建可能需要更长的时间，直到缓存重新建立。","This resource can be managed by a restricted set of users and/or teams.":"这个资源可由一组受限的用户和/或团队管理。","This resource can be managed by any user with access to this environment.":"任何有权访问此环境的用户都可以管理这个资源。","This resource can only be managed by administrators.":"这个资源只能由管理员管理。","This route is already used.":"此路线已被使用","This service has no ports published.":"此服务未发布任何端口。","This service is being updated. Editing this service is currently disabled.":"正在更新此服务。编辑此服务当前已禁用。","This service is not connected to any networks.":"此服务未连接到任何网络。","This setting only applies to manually created environments.":"此设置仅适用于手动创建的环境。","This stack is orphaned. You can re-associate it with the current":"此堆栈为孤立堆栈。您可以使用“关联到此环境”功能将其重新关联到当前环境。","This stack was created inside an environment that is no longer registered inside Portainer.":"此堆栈在不再注册于 Portainer 内的环境中创建。","This stack was created outside of Portainer. Control over this stack is limited.":"此堆栈在 Portainer 外部创建。对此堆栈的控制权受限。","This stack will be deployed using":"此技术栈将通过以下方式部署","This tag already exists.":"该标签已存在。","This team already exists.":"该团队已存在。","This template type cannot be deployed on this environment.":"当前环境下无法部署此类型的模板。","This value must be greater than zero.":"该值必须大于零。","This view displays real-time statistics about the container":"此视图显示有关容器","This view displays real-time statistics about the node":"此视图显示有关节点的实时统计信息","This will allow you to manage the Kubernetes environment where Portainer is running.":"这将允许您管理运行Portainer的Kubernetes环境。","This will automatically deploy a container with a public IP address":"这将自动部署具有公共IP地址的容器","This will back up your Portainer server configuration and does not include containers.":"这将备份你的 Portainer 服务器配置，不包含容器。","This will delete all untagged (dangling) images in this environment.":"这将删除此环境中的所有无标签（悬空）镜像。","This will restore the Portainer metadata which contains information about the environments, stacks and applications, as well as the configured users.":"这将恢复包含环境、堆栈、应用以及已配置用户信息的 Portainer 元数据。","Time":"时间","Time before users are forced to relogin.":"强制用户重新登录前的时间。","Time should be set according to the chosen environments' timezone.":"时间应根据所选环境的时区设置。","Time to wait before force killing a container (default none).":"在强制终止容器之前等待的时间（默认为无）。","Timeout to wait for Portainer restarting":"等待 Portainer 重启超时","Title":"标题","Title is required.":"标题为必填项","Title must be unique":"标题必须唯一","TLS CA certificate":"TLS CA 证书","TLS certificate":"TLS 证书","TLS only":"仅 TLS 加密","TLS with client verification only":"启用 TLS（仅客户端校验）","TLS with server and client verification":"启用 TLS（双向服务端与客户端证书校验）","TLS with server verification only":"启用 TLS（仅服务端校验）","to add an environment.":"添加环境。","to add environments.":"添加环境。","to be able to register ingresses inside":"中启用入口功能才能在此namespace内注册入口。","To connect via socket, Portainer server must be running in a Podman container.":"要通过套接字连接，Portainer 服务器必须在 Podman 容器中运行。","To create a MACVLAN network you need to create a configuration, then create the network from this configuration.":"要创建 MACVLAN 网络，您需要创建一个配置，然后从该配置创建网络。","to create one.":"创建一个。","to create some.":"创建团队。","to define container registry.":"上定义容器注册表。","to delete a tag.":"删除标签。","To enable rebuilding of an image if already present on Docker":"如需在 Docker 独立环境中重新构建已存在的镜像，请在您的 compose 文件中包含","To enable rebuilding of an image if already present on Docker standalone environments, include":"若要在 Docker 独立环境中重新构建已存在的镜像，请添加以下配置","to manage teams.":"来管理团队。","to manage their accesses.":"配置其访问权限。","to manage them.":"来管理它们。","to manage users.":"来管理用户。","To manage your helm repositories globally, navigate to":"要全局管理你的 Helm 仓库，请导航至","to pull an image or on the trash icon":"拉取镜像或在垃圾桶图标上","to push an image or on the download icon":"推送镜像，或点击下载图标","To rename the stack, choose the same environment when migrating.":"如需重命名堆栈，请在迁移时选择相同的环境。","to retrieve the credentials required below.":"检索下面所需的凭据。","To use the socket, ensure that you have started the Podman rootful socket:":"要使用该套接字，请确保已启动 Podman 特权套接字：","to use this functionality, and the root of the host must be bind-mounted to":"要使用此功能，必须将主机的根目录以绑定挂载方式挂载到","Toggle Dropdown":"切换下拉列表","tooltip":"推送到镜像仓库","Total":"全部","Total bandwidth":"总带宽","Total capacity":"总容量","Total CPU":"总 CPU","Total IOPS":"全部 IOPS","Total memory":"总内存","Total users in team":"团队成员总数","Trace arbitrary processes using ptrace(2).":"使用 ptrace(2) 跟踪任意进程。","Traefik support is experimental.":"Traefik 支持是实验性的。","Tree":"树状图 (Tree)","Trigger something that will wake up the system.":"触发唤醒系统的定时器。","Triggering a manual refresh will poll each environment to retrieve its information, this may take a few moments.":"触发手动刷新将轮询每个环境以检索其信息，这可能需要一些时间。","Truncate container name":"截断容器名称","TTY":"伪终端","tx":"发送 (TX)","TX on eth0":"发送 (TX)","Type":"类型","Type filter":"类型筛选","Unable to add Storidge drive":"无法添加存储驱动器","Unable to apply configuration":"无法应用配置","Unable to associate stack":"无法关联堆栈","Unable to build image":"无法构建镜像","Unable to check for status":"无法检查状态","Unable to clone config":"无法克隆配置","Unable to conect your environment":"U无法连接您的环境","Unable to connect container to network":"无法将容器连接到网络","Unable to connect to the Docker environment":"无法连接到Docker环境","Unable to connect to the Kubernetes environment":"无法连接到Kubernetes环境","Unable to connect your environment":"无法连接您的环境","Unable to create accesses":"无法创建访问权限","Unable to create administrator user":"无法创建管理员用户","Unable to create application":"无法创建应用程序","Unable to create config":"无法创建配置","Unable to create container":"无法创建容器","Unable to create environment":"无法创建环境","Unable to create group":"无法创建组","Unable to create image":"无法创建镜像","Unable to create namespace":"无法创建 namespace","Unable to create network":"无法创建网络","Unable to create registries":"无法创建镜像仓库","Unable to create registry":"无法创建镜像仓库","Unable to create service":"无法创建服务","Unable to create snapshot":"无法创建快照","Unable to create stack":"无法创建/更新堆栈","Unable to create Storidge volume snapshot":"无法创建存储卷快照","Unable to create tag":"无法创建标签","Unable to create team":"无法创建团队","Unable to create user":"无法创建用户","Unable to create volume":"无法创建存储卷","Unable to create webhook":"无法创建 webhook","Unable to de-associate environment":"无法解除与环境的关联","Unable to delete profile":"无法删除配置文件","Unable to delete webhook":"无法删除 webhook","Unable to deploy stack":"无法部署堆栈","Unable to detect any storage class available to persist data. Users won't be able to persist application data inside this cluster.":"无法检测到任何可用于持久化数据的存储类。 用户将无法在此集群中保留应用程序数据。","Unable to determine which action to do to create environment":"无法确定要执行哪些操作来创建环境","Unable to disconnect container from network":"无法断开容器与网络的连接","Unable to download backup":"无法下载备份","Unable to download image":"无法下载镜像","Unable to download image(s)":"无法下载镜像","Unable to duplicate stack":"无法复制堆栈","Unable to evict pod":"无法驱逐 pod","Unable to exec into container":"无法执行到容器","Unable to fetch existing registries":"无法获取现有镜像仓库","Unable to find pod":"找不到 pod","Unable to force update service":"无法强制更新服务","Unable to get user details":"无法获取用户详细信息","Unable to initialize cluster visualizer":"无法初始化群集可视化工具","Unable to initialize view":"无法初始化视图","Unable to inspect container":"无法检查容器","Unable to kill container":"无法强制终止容器","Unable to load custom templates":"无法加载自定义模板","Unable to load dashboard data":"无法加载仪表盘数据","Unable to load events":"无法加载事件","Unable to load group details":"无法加载组详细信息","Unable to load groups":"无法加载组","Unable to load view data":"无法加载视图数据","Unable to login":"无法登录","Unable to login via OAuth":"无法通过 OAuth 登录","Unable to migrate stack":"无法迁移堆栈","Unable to pause container":"无法暂停容器","Unable to pull and redeploy":"无法拉取并重新部署","Unable to pull image":"无法拉取镜像","Unable to pull image from repository":"无法从仓库中拉取镜像","Unable to push image tag":"无法推送镜像标记","Unable to push image to repository":"无法将镜像推送到仓库","Unable to put node in maintenance mode":"无法将节点置于维护模式","Unable to put node out of maintenance mode":"无法将节点置于维护模式","Unable to re-create container":"无法重新创建容器","Unable to reach metrics API, make sure metrics server is properly deployed inside":"无法访问指标 API，请确保指标服务器已正确部署在该集群内。","Unable to redeploy the application":"无法重新部署应用程序","Unable to remove accesses":"无法删除访问权限","Unable to remove application":"无法删除应用程序","Unable to remove config":"无法删除配置","Unable to remove container":"无法删除容器","Unable to remove container group":"无法删除容器 group","Unable to remove custom template":"无法删除自定义模板","Unable to remove drive from storage pool":"无法从存储池中删除驱动器","Unable to remove environment":"无法删除环境","Unable to remove group":"无法删除群组","Unable to remove image":"无法删除镜像","Unable to remove namespace":"无法移除namespace","Unable to remove network":"无法删除网络","Unable to remove node":"无法删除节点","Unable to remove registry":"无法删除注册表","Unable to remove secret":"无法删除secret","Unable to remove service":"无法删除服务","Unable to remove snapshot":"无法删除快照","Unable to remove stack":"无法删除堆栈","Unable to remove Storidge drive":"无法移除存储驱动器","Unable to remove Storidge volume snapshot":"无法删除存储卷快照","Unable to remove tag":"无法删除标签","Unable to remove team":"无法删除团队成员","Unable to remove user":"无法删除用户","Unable to remove users":"无法删除用户","Unable to remove volume":"无法删除存储卷","Unable to rename container":"无法重命名容器","Unable to resize tty of container":"无法调整容器的tty大小","Unable to resize tty of exec":"无法调整exec的tty大小","Unable to restart container":"无法重启容器","Unable to restore the backup":"无法恢复备份","Unable to resume container":"无法恢复容器","Unable to retreive namespaces":"无法检索namespaces","Unable to retrieve accesses":"无法检索访问","Unable to retrieve agent information":"无法检索代理信息","Unable to retrieve application details":"无法检索应用程序详细信息","Unable to retrieve application logs":"无法检索应用程序日志","Unable to retrieve application related events":"无法检索与应用程序相关的事件","Unable to retrieve application settings":"无法获取应用程序设置","Unable to retrieve application stats":"无法检索应用程序统计信息","Unable to retrieve applications":"无法检索应用程序","Unable to retrieve applications.":"无法检索应用程序。","Unable to retrieve cluster information":"无法检索群集信息","Unable to retrieve config details":"无法检索配置详细信息","Unable to retrieve configs":"无法检索配置","Unable to retrieve configurations":"无法检索配置","Unable to retrieve container":"无法检索容器","Unable to retrieve container details":"无法检索容器详细信息","Unable to retrieve container info":"无法检索容器信息","Unable to retrieve container information":"无法检索容器信息rmation","Unable to retrieve container logs":"无法检索容器日志","Unable to retrieve container statistics":"无法获取容器统计信息","Unable to retrieve containers":"无法检索容器","Unable to retrieve Containers":"无法检索容器","Unable to retrieve containers in network":"无法检索网络中的容器","Unable to retrieve custom template data":"无法检索自定义模板数据","Unable to retrieve Custom Template file":"无法检索自定义模板文件","Unable to retrieve Custom Templates":"Unable to retrieve 自定义模板","Unable to retrieve drive details":"无法检索驱动器详细信息","Unable to retrieve engine details":"无法检索引擎详细信息","Unable to retrieve engine events":"无法检索引擎事件","Unable to retrieve environment configuration":"无法检索环境配置","Unable to retrieve environment details":"无法检索环境详细信息","Unable to retrieve environment groups":"无法检索环境组","Unable to retrieve environment information":"无法检索环境信息","Unable to retrieve environments":"无法获取环境列表","Unable to retrieve helm application details":"无法检索 helm 应用程序详细信息","Unable to retrieve host information":"无法检索主机信息","Unable to retrieve image details":"无法检索镜像详细信息","Unable to retrieve images":"无法检索镜像","Unable to retrieve informations for macvlan":"无法检索 macvlan 的信息","Unable to retrieve ingresses":"无法检索入口","Unable to retrieve ingresses.":"无法检索入口。","Unable to retrieve namespace information":"无法检索namespace信息","Unable to retrieve namespace related events":"无法检索namespace相关事件","Unable to retrieve namespace resource usage":"无法检索 amespace 资源使用情况","Unable to retrieve namespaces":"无法检索 namespaces","Unable to retrieve network details":"无法检索网络详细信息","Unable to retrieve network drivers":"无法检索网络驱动程序","Unable to retrieve network info":"无法检索网络信息","Unable to retrieve networks":"无法检索网络","Unable to retrieve node":"无法检索节点","Unable to retrieve node details":"无法检索节点详细信息","Unable to retrieve node events":"无法检索节点事件","Unable to retrieve node resource usage":"无法检索节点资源使用情况","Unable to retrieve nodes":"无法检索节点","Unable to retrieve plugins information from system":"无法从系统中检索插件信息","Unable to retrieve profile details":"无法检索配置文件详细信息","Unable to retrieve projects":"无法获取 GitLab 项目","Unable to retrieve public settings":"无法检索公共设置","Unable to retrieve registries":"无法检索注册表","Unable to retrieve registry":"无法检索注册表","Unable to retrieve registry details":"无法获取镜像仓库详情","Unable to retrieve roles":"无法检索角色","Unable to retrieve running containers":"无法检索正在运行的容器","Unable to retrieve secret details":"无法检索secret详细信息","Unable to retrieve secrets":"无法检索secrets","Unable to retrieve service details":"无法检索服务详细信息","Unable to retrieve services":"无法检索服务","Unable to retrieve snapshot details":"无法检索快照详细信息","Unable to retrieve stack details":"无法检索堆栈详细信息","Unable to retrieve stack logs":"无法检索堆栈日志","Unable to retrieve stacks":"无法检索堆栈","Unable to retrieve Storidge drive":"无法检索存储驱动器","Unable to retrieve Storidge drives":"无法检索存储驱动器","Unable to retrieve Storidge events":"无法检索 Storridge 事件","Unable to retrieve Storidge information":"无法检索 Storridge 信息","Unable to retrieve Storidge node":"无法检索 Storridge 节点","Unable to retrieve Storidge nodes":"无法检索 Storridge 节点","Unable to retrieve Storidge profile details":"无法检索 Storridge 个人资料详细信息","Unable to retrieve Storidge profiles":"无法检索 Storidge 个人资料","Unable to retrieve Storidge snapshot":"无法检索存储快照","Unable to retrieve Storidge snapshots":"无法检索存储快照","Unable to retrieve Storidge version":"无法检索 Storridge 版本","Unable to retrieve Storidge volume":"无法检索 Storridge 存储卷","Unable to retrieve Swarm details":"无法检索Swarm详细信息","Unable to retrieve tags":"无法检索标签","Unable to retrieve task details":"无法检索任务详细信息","Unable to retrieve task logs":"无法检索任务日志","Unable to retrieve tasks":"无法检索任务","Unable to retrieve teams":"无法检索团队","Unable to retrieve Template":"无法检索模板","Unable to retrieve Templates":"无法检索模板","Unable to retrieve the \"add node\" command":"无法检索“添加节点”命令","Unable to retrieve the ComposeSyntaxMaxVersion":"无法检索 ComposeSyntaxMaxVersion","Unable to retrieve user information":"无法获取用户信息","Unable to retrieve user memberships":"无法检索用户成员资格","Unable to retrieve users":"无法获取用户信息","Unable to retrieve users and teams":"无法检索用户和团队","Unable to retrieve volume details":"无法检索存储卷详细信息","Unable to retrieve volume drivers":"无法检索存储卷驱动程序","Unable to retrieve volumes":"无法检索存储卷","Unable to retrieve webhooks":"无法检索网络钩子","Unable to retrive registry":"无法检索注册表","Unable to rollback service":"无法回滚服务","Unable to rollback the application":"无法回滚应用程序","Unable to save application settings":"无法保存应用程序设置","Unable to save stack settings":"无法保存堆栈设置","Unable to scale service":"无法扩展服务","Unable to start container":"无法启动容器","Unable to start stack":"无法启动堆栈","Unable to stop container":"无法停止容器","Unable to stop stack":"无法停止堆栈","Unable to tag image":"无法标记镜像","Unable to update access control":"无法更新访问控制","Unable to update accesses":"无法更新访问","Unable to update application":"无法更新应用程序","Unable to update application settings":"...withError('无法更新应用程序设置')","Unable to update authentication settings":"无法更新身份验证设置","Unable to update custom template":"无法更新自定义模板","Unable to update environment":"无法更新环境","Unable to update group":"无法更新群组","Unable to update node":"无法更新节点","Unable to update profile":"无法更新个人资料","Unable to update registry":"无法更新镜像仓库","Unable to update restart policy":"无法更新重启策略","Unable to update service":"无法更新服务","Unable to update settings":"无法更新设置","Unable to update Storidge volume":"无法更新Storridge存储卷","Unable to update user password":"无法更新用户密码","Unable to update user permissions":"无法更新用户权限","Unable to update user theme":"无法更新用户主题","Unable to update volume":"无法更新存储卷","Unable to upload image":"无法上传镜像","Unable to verify administrator account existence":"无法验证管理员账户是否存在","Unassigned":"未分配","Unassigned environments":"未分配的环境","Unassociated environments":"未关联的环境","Unauthorized":"未授权","ungoverned":"未接管","Ungoverned":"未接管","Unhealthy":"不健康","unique":"名称必须唯一","Unknown":"未知","unknown version":"未知版本","Unless stopped":"除非手动停止 (Unless stopped)","Unless Stopped":"除非手动停止 (Unless Stopped)","unlimited":"无限制","Unmark as system":"取消标记为系统","Unmarking this namespace as system will allow non administrator users to manage it and the resources in contains depending on the access control settings. Are you sure?":"取消将此命名空间标记为系统将允许非管理员用户根据访问控制设置管理它和包含的资源。 你确定吗？","unmounted":"卸载","unpaused":"未暂停","Unselect":"取消选择","Unsupported event":"不支持的事件","Unused":"未使用","unused":"未使用","Unused images":"未使用镜像","Unused volumes":"未使用存储卷","up":"在线","Up":"在线","Update":"更新","Update & Rollback":"更新与回滚","Update & rollback":"更新与回滚","Update & Rollback Scheduler":"更新与回滚计划","Update and rollback":"更新与回滚","Update application":"更新应用","Update config":"更新配置","Update config & Restart":"更新配置 & 重启","Update configuration":"更新配置","Update custom template":"更新自定义模板","Update delay":"更新延迟","Update Delay":"更新延迟","Update environment":"更新环境","Update failure action":"更新失败动作","Update Failure Action":"更新失败操作","Update Helm repository":"更新 Helm 仓库","Update in progress...":"正在更新...","Update Limits":"更新资源限制","Update namespace":"更新 namespace","Update order":"更新顺序","Update Ownership":"更新所有权","Update ownership":"更新所有权","Update parallelism":"更新 parallelism","Update Parallelism":"更新并行性","Update password":"更新密码","Update registry":"更新仓库","Update Schedule":"更新计划","Update the application":"更新应用程序","Update the group":"更新群组","Update the service":"更新服务","Update the stack":"更新堆栈","Update the template":"更新模板","Update theme":"更新主题","Updated":"更新时间","Updated schedule successfully":"计划更新成功","Updater image is required":"更新程序镜像是必填项","Updates are done based on groups, allowing you to choose multiple devices at the same time and the ability to roll out progressively across all environments by scheduling them for different days.":"更新基于分组进行，允许您同时选择多个设备，并能够通过为它们安排不同的日期在所有环境中逐步推出。","Updating custom template...":"正在更新自定义模板...","Updating environment...":"正在更新环境...","Updating Ownership":"更新所有权中","Updating registry...":"正在更新仓库...","Updating the application may cause a service interruption. Do you wish to continue?":"更新应用程序可能会导致服务中断。你想继续吗？","Updating user access will require the affected user(s) to logout":"更新用户访问权限将需要受影响的用户注销并重新登录以使更改生效。","Upgrade to Business Edition":"升级至商业版","Upload":"上传","Upload a private key, commonly a key, or a pem file.":"上传私钥，通常是 key 或 pem 文件。","Upload a X.509 certificate, commonly a crt, a cer, or a pem file.":"上传 X.509 证书，通常是 crt、cer 或 pem 文件。","Upload backup file":"上传备份文件","Upload from your computer":"从您的计算机上传","Upload in progress...":"上传进行中...","URL":"URL 地址","URL is already added":"该 URL 已经添加","URL is required":"请输入 URL","URL of an Amazon Elastic Container Registry, which contains an account id and region.":"Amazon 弹性容器注册表 (ECR) 的 URL，包含账户 ID 和区域。","URL of an Azure Container Registry. Any protocol will be stripped.":"Azure 容器注册表的 URL。任何协议前缀都会被自动去除。","URL of Gitlab instance.":"GitLab 实例的 URL 地址。","URL of Gitlab registry instance.":"GitLab 镜像仓库实例的 URL 地址。","URL of the Portainer instance that the agent will use to initiate the communications.":"代理将用于发起通信的 Portainer 实例的 URL。","URL or IP address of a Docker host. The Docker API must be exposed over a TCP port. Please refer to the Docker documentation to configure it.":": 'Docker 主机的 URL 或 IP 地址。Docker API 必须通过 TCP 端口暴露。请参考 Docker 官方文档进行配置。'","URL or IP address of a Docker registry. Any protocol or trailing slash will be stripped if present.":"Docker 镜像仓库的 URL 或 IP 地址。若包含协议头或末尾斜杠将被自动去除。","URL or IP address where exposed containers will be reachable. This field is optional and will default to the environment URL.":"暴露的容器对外可访问的 URL 或 IP 地址。此项为选填，默认使用环境 URL。","URL used by Portainer to redirect the user to the OAuth provider in order to log the user out of the identity provider session.":"Portainer 使用的 URL 将用户重定向到 OAuth 提供程序，以便将用户从身份提供程序会话中注销。","URL used by the OAuth provider to redirect the user after successful authentication. Should be set to your Portainer instance URL":"OAuth 提供程序用于在成功验证后重定向用户的 URL。 应设置为您的 Portainer 实例 URL","URL used to authenticate against the OAuth provider. Will redirect the user to the OAuth provider login view":"用于针对 OAuth 提供程序进行身份验证的 URL。 将用户重定向到 OAuth 提供者登录视图","us-west-1":"例如 us-west-1","Use a custom template":"使用自定义模板","Use a git repository":"使用 git 仓库","Use acct(2), switch process accounting on or off.":"使用 acct(2) 开启或关闭进程记账。","Use All GPUs":"使用所有 GPU","Use an Edge stack app or custom template":"使用 Edge 栈应用或自定义模板","Use chroot(2), change root directory.":"使用 chroot(2) 改变根目录。","Use CIFS volume":"使用 CIFS 存储卷","Use client certificates and server verification":"使用客户端证书并校验服务端证书","Use client certificates without server verification":"使用客户端证书，不校验服务端证书","Use custom command":"使用自定义命令","Use custom logo":"使用自定义 Logo","Use default configuration":"使用默认配置","Use default interval":"使用默认间隔","Use internal authentication":"使用内置认证","Use NFS volume":"使用 NFS 存储卷","Use organisation registry":"使用机构注册表","Use organization registry":"使用组织镜像仓库","Use our Web editor":"使用我们的网页编辑器","Use RAW and PACKET sockets.":"使用 RAW 和 PACKET 套接字。","Use reboot(2) and kexec_load(2), reboot and load a new kernel for later execution.":"使用 reboot(2) 和 kexec_load(2)，重启系统并加载新内核以供后续执行。","Use SSO":"使用SSO","Use StartTLS":"使用 StartTLS","Use TLS":"使用 TLS","Use Up and Down to choose options, press Enter to select the currently focused option, press Escape to exit the menu, press Tab to select the option and exit the menu.":"使用上下键选择选项，按 Enter 键选择当前聚焦的选项，按 Escape 键退出菜单，按 Tab 键选择选项并退出菜单。","Use vhangup(2); employ various privileged ioctl(2) operations on virtual terminals.":"使用 vhangup(2)；在虚拟终端上使用各种特权 ioctl(2) 操作。","Used":"已使用","Used images":"已使用镜像","Used volumes":"已使用存储卷","User":"用户","User access all environments":"用户拥有所有环境的访问权限","User Activity":"用户活动","User activity logs":"用户活动日志","User added to team":"用户已加入团队","User authentication activity":"用户身份验证活动","User authentication logs":"用户身份验证日志","User details":"用户详情","User Filter":"用户筛选","User identifier":"用户标识符","User is now team leader":"用户已设置为团队负责人","User is now team member":"用户已设置为普通成员","User management":"用户管理","User Menu":"用户菜单","User menu toggle":"展开用户菜单","User Name":"用户名","User removed from team":"已从团队中移除用户","User search configurations":"用户搜索配置","User Search Path (optional)":"用户搜索路径（可选）","User settings":"个人设置","User successfully created":"用户创建成功","User successfully deleted":"用户删除成功","User successfully removed":"用户已成功删除","User successfully updated":"用户更新成功","User theme":"用户主题","User theme settings successfully updated":"用户主题设置已成功更新","User theme successfully updated":"用户主题已成功更新","User-related":"用户管理","Username":"用户名","Username already taken":"用户名已被占用","Username attribute":"用户名属性","Username Format":"用户名格式","Username is already taken":"该用户名已被使用","Username is required":"用户名是必填项","Username must exactly match username defined in external LDAP source.":"? '用户名必须与外部 LDAP 源中定义的用户名完全匹配。'","Username or UID.":"用户名或UID。","Users":"用户","Users removal synchronize between groups and teams only available in":"群组与团队之间的用户移除同步功能仅适用于","Users successfully removed":"用户删除成功","Users view":"用户视图","using command":"执行命令","Validation Error":"验证错误","Validation failed":"邮箱是必填项","value":"值","Value":"值","value is assumed.":"作为标签。","Value is invalid.":"value是必需的。","Value is required":"值是必填项","Value is required.":"value是必需的。","Variables definition":"变量定义","Version":"版本","Version is required":"版本是必填项","Very strong password":"超强密码","View all notifications":"查看所有通知","View registries via an environment to manage access for user(s)":"可通过具体环境查看镜像仓库，以管理用户和/或团队的访问权限","View registries via an environment to manage access for user(s) and/or team(s)":"通过环境查看注册表以管理用户和/或团队的访问权限","View stack":"查看栈文件","Volume":"存储卷","volume":"存储卷","VOLUME":"存储卷","Volume browser":"存储卷浏览","Volume details":"存储卷详情","Volume expansion":"存储卷扩展","Volume is required.":"存储卷是必须的。","Volume list":"存储卷列表","Volume mapping":"存储卷与路径映射","Volume Plugins":"存储卷插件","Volume successfully created":"存储卷成功创建","Volume successfully removed":"已成功删除存储卷","Volume successfully updated":"存储卷已成功更新","Volumes":"存储卷","volumes":"存储卷","Waiting Room":"等待区","warning":"警告","Warning":"警告","WARNING: interrupting this operation before it has finished will result in the loss of all tags. Are you sure you want to do this?":"警告：在操作完成之前中断此操作将导致所有标签丢失。你确定要这样做吗？","We could not connect your local environment to Portainer.":"无法将您的本地环境连接至 Portainer。","Weak password":"弱密码","Web editor":"Web 编辑器","Webhook":"网络钩子","Webhook (or callback URI) used to automate the recreation of this container. Sending a POST request to this callback URI (without requiring any authentication) will pull the most up-to-date version of the associated image and recreate this container.":"用于自动重建此容器的 Webhook（或回调 URL）。向此回调 URL 发送 POST 请求（无需任何身份验证）将拉取相关镜像的最新版本并重新创建此容器。","Webhook (or callback URI) used to automate the update of this service. Sending a POST request to this callback URI (without requiring any authentication) will pull the most up-to-date version of the associated image and re-deploy this service.":"网络钩子（或回调URI）用于自动更新此服务。向此回调URI发送POST请求（无需任何身份验证）将获取关联镜像的最新版本并重新部署此服务。","Webhook created successfully":"Webhook 创建成功","Webhook deleted successfully":"Webhook 删除成功","Webhook ID is required":"Webhook ID 是必填项","Webhooks":"网络钩子","Welcome back! Please enter your details":"欢迎回来！请输入您的账号信息","Welcome to Portainer":"欢迎使用 Portainer","When a range of ports on the host and a single port on the container is specified, Docker will randomly choose a single available port in the defined range and forward that to the container port.":"如果指定了主机端口范围和容器单个端口，Docker 将在定义的范围内随机选择一个可用端口并转发到该容器端口。","When allowing self-signed certificates the edge agent will ignore the domain validation when connecting to Portainer via HTTPS":"当允许自签名证书时，边缘代理在通过HTTPS连接到Portainer时将忽略域验证","When container entrypoint is entered as part of the Command field, set Entrypoint to Override mode and leave blank, else it will revert to default.":"如果容器 entrypoint 已作为命令字段的一部分输入，请将 Entrypoint 设置为覆盖模式并保持为空，否则将恢复为默认值。","When deploying via":"通过以下方式部署时","When enabled, bind mounts are hidden from regular users when creating containers, services, or stacks.":"启用后，普通用户在创建容器、服务或堆栈时无法看到绑定挂载。","When enabled, new edge agents wait for manual approval":"启用后，新的边缘 Agent 需要在","When enabled, Portainer will automatically remove the container when it exits. This is useful when you want to use the container only once.":"启用后，容器在退出时会自动被删除。适用于一次性运行的临时任务容器。","When enabled, Portainer will automatically try to pull the specified image before creating the container.":"启用后，Portainer 在创建容器前会自动尝试拉取指定镜像。","When enabled, Portainer will let Docker automatically map a random port on the host to each one defined in the image Dockerfile.":"启用后，Portainer 将让 Docker 自动将主机上的随机端口映射到镜像 Dockerfile 中定义的每个端口。","When enabled, regular users will be able to use Portainer volume management features.":"启用后，普通用户将能够使用 Portainer 卷管理功能。","When enabled, regular users will not be able to use bind mounts when creating containers.":"启用后，普通用户在创建容器时将无法使用绑定安装。","When enabled, regular users will not be able to use privileged mode when creating containers.":"启用后，普通用户在创建容器时将无法使用特权模式。","When enabled, you can restrict the access and management of this resource.":"启用后，您可以限制对此资源的访问和管理。","When using advanced mode, image and repository":"当使用高级模式时，镜像和存储库","When using internal authentication, Portainer will encrypt user passwords and store credentials locally.":"使用内部身份验证时，Portainer 将加密用户密码并在本地存储凭据。","When using LDAP authentication, Portainer will delegate user authentication to a LDAP server and fallback to internal authentication if LDAP authentication fails.":"使用 LDAP 认证时，Portainer 将委托 LDAP 服务器进行用户认证，如果 LDAP 认证失败，则回退到内部认证。","When using SSO the OAuth provider is not forced to prompt for credentials.":"使用 SSO 时，不会强制 OAuth 提供程序提示输入凭据。","When using the socket, ensure that you have started the Portainer container with the following Docker flag":"使用via socket时，请确保已使用以下Docker标志启动Portainer容器","When using the socket, ensure that you have started the Portainer container with the following Docker flag:":"使用套接字时，请确保已通过以下 Docker 标志启动 Portainer 容器：","When using the socket, ensure that you have started the Portainer container with the following Podman flag:":"使用套接字时，请确保已通过以下 Podman 参数启动 Portainer 容器：","will be used.":"将被使用。","will not occur.":"范围外执行。","With automatic user provisioning enabled, Portainer will create user(s) automatically with standard user role and assign them to team(s) which matches to LDAP group name(s).":"启用自动用户设置后，Portainer将使用标准用户角色自动创建用户，并将其分配给与LDAP组名匹配的团队。","With automatic user provisioning enabled, Portainer will create user(s) automatically with standard user role and assign them to team(s) which matches to LDAP group name(s). If disabled, users must be created in Portainer beforehand.":"启用自动创建用户后，Portainer 将使用标准用户角色自动创建用户，并将其分配到与 LDAP 组名称匹配的团队。如果禁用，则必须事先在 Portainer 中创建用户。","With automatic user provisioning enabled, Portainer will create user(s) automatically with the standard user role. If disabled, users must be created beforehand in Portainer":"启用自动用户配置后，Portainer 将自动创建具有标准用户角色的用户。 如果禁用，则必须事先在 Portainer 中创建用户才能登录。","With automatic user provisioning enabled, Portainer will create user(s) automatically with the standard user role. If disabled, users must be created beforehand in Portainer in order to login.":"启用自动用户配置后，Portainer 将自动创建具有标准用户角色的用户。如果禁用此功能，则必须事先在 Portainer 中创建用户才能登录。","Within the console:":"在控制台中：","Workflows":"工作流","Working Dir":"工作目录 (Working Dir)","Working directory":"工作目录","Working directory inside the container.":"容器内的工作目录。","Wrap lines":"换行","Writable":"可读写 (Writable)","Write (Aggregate)":"写入 (聚合)","Write records to kernel auditing log.":"向内核审计日志写入记录。","Write your own cron rule":"编写自己的 cron 规则","Yes":"确定","You are about to remove a container.":": '您即将删除一个容器。'","You are about to remove a running container.":"? '您即将删除一个正在运行的容器。'","You are about to remove one or more container.":"您将要删除一个或多个容器。","You are about to remove one or more containers.":"您即将移除一个或多个容器。","You are about to remove one or more running container.":"您将要删除一个或多个正在运行的容器。","You are about to remove one or more running containers.":"你即将移除一个或多个正在运行的容器。","You are about to restore Portainer from this backup.":"您即将从该备份恢复 Portainer。","You are currently using a free account to pull images from DockerHub and will be limited to 200 pulls every 6 hours. Remaining pulls":"您当前正使用免费账户从 DockerHub 拉取镜像，拉取限制为每 6 小时 200 次。剩余拉取次数：","You are currently using an anonymous account to pull images from DockerHub and will be limited to 100 pulls every 6 hours. Contact your administrator to configure":"您当前正使用匿名账户从 DockerHub 拉取镜像，拉取限制为每 6 小时 100 次。请联系您的管理员以配置 DockerHub 身份验证。剩余拉取次数：","You can assign one or more leaders to this team. Team leaders can manage their teams users and resources.":"您可以为此团队分配一名或多名负责人。团队负责人可以管理其团队的用户和资源。","You can configure multiple AD Controllers for authentication fallback. Make sure all servers are using the same configuration (i.e. if TLS is enabled, they should all use the same certificates).":"你可以配置多个 AD 控制器以实现身份验证回退。请确保所有服务器使用相同的配置（例如：若启用了 TLS，则所有服务器都应使用相同的证书）。","You can configure multiple LDAP Servers for authentication fallback. Make sure all servers are using the same configuration (i.e. if TLS is enabled, they should all use the same certificates).":"你可以配置多台 LDAP 服务器作为身份验证的备用方案。请确保所有服务器使用相同的配置（例如：如果启用了 TLS，则所有服务器都应使用相同的证书）。","You can connect Portainer to a Docker environment via socket or via TCP. You can find more information about how to expose the Docker API over TCP":"您可以通过via socket或TCP将Portainer连接到Docker环境。 您可以在","You can create an image from this container, this allows you to backup important data or save helpful configurations. You'll be able to spin up another container":"您可以从此容器创建镜像，这使您可以备份重要数据或保存有用的配置。 之后您将能够基于此镜像启动另一个容器。","You can create an image from this container, this allows you to backup important data or save helpful configurations. You'll be able to spin up another container based on this image afterward.":"你可以基于此容器创建镜像，这一功能可用于备份重要数据或保存实用配置。之后你就能基于该镜像启动新的容器。","You can find more information about access modes":"您可以","You can get more information about Compose file format in the":"有关 Compose 文件格式的更多信息，请参见","You can get more information about Dockerfile format in the":"有关 Dockerfile 格式的更多信息，请参见","You can hide containers with specific labels from Portainer UI. You need to specify the label name and value.":"您可以在 Portainer UI 中隐藏带有特定标签的容器。 您需要指定标签名称和值。","You can onboard different types of environments, select all":"您可以接入不同类型的环境，请选择所有适用的环境。","You can onboard different types of environments, select all that apply.":"您可以加入不同类型的环境，选择所有适用的环境。","You can read more about pre-staging in the userguide available":"您可以在","You can read more about the Edge agent in the userguide available":"您可以点击","You can select which environment should be part of this group by moving them to the associated environments table. Simply click on any environment entry to move it from one":"您可以通过将它们移动到关联的环境表来选择应该属于该组的环境。 只需单击任何环境条目即可将其从一张表移动到另一张表。","You can select which environment should be part of this group by moving them to the associated environments table. Simply click on any environment entry to move it from one table":"您可以通过将它们移动到关联的环境表来选择应该属于该组的环境。 只需单击任何环境条目即可将其从一张表移动到另一张表。","You can select which team(s) will be able to manage this resource.":"您可以选择哪些团队能够管理此资源。","You can select which teams(s) will be able to manage this resource.":"您可以选择哪些团队将能够管理这个资源。","You can select which user(s) will be able to manage this resource.":"? '您可以选择哪些用户能够管理此资源。'","You can set a custom banner that will be shown to all users during login.":"你可以设置一个自定义横幅，该横幅将在所有用户登录时显示给他们。","You can set a quota on the amount of external load balancers that can be created inside this namespace. Set this quota to 0 to effectively disable the use of load":"您可以为可以在此namespace内创建的外部负载均衡器的数量设置配额。 将此配额设置为 0 以有效禁用此namespace中的负载平衡器。","You can specify a list of annotations that will be associated to the ingress.":"您可以指定将与入口关联的注释列表。","You can specify multiple names to your image.":"您可以为镜像指定多个名称。","You can specify the URL to your logo here. For an optimal display":"您可以在此指定自定义 Logo 的 URL 地址。为获得最佳显示效果，Logo 的建议尺寸为 155px 乘以 55px。","You can specify the URL to your logo here. For an optimal display, logo dimensions should be 155px by 55px.":"您可以在此处指定logo的 URL。 为获得最佳显示效果，logo尺寸应为 155 像素 x 55 像素","You can specify the URL to your own":"您可以指定您自己的 URL","You can specify the URL to your own template definitions file here.":"您可以在此指定自定义模板定义文件的 URL。","You can specify the URL to your own template definitions file here. See":"您可以在此处指定您自己的模板定义文件的 URL。 见","You can upgrade from any agent version to 2.17 or later only.":"你只能从任何 agent 版本升级到 2.17 或更高版本。不能升级到 2.17 之前的 agent 版本。回滚到原始版本的功能仅适用于 2.15.0 及更高版本。","You can upload a backup file from your computer.":"您可以从本地计算机上传备份文件。","You can upload a Compose file from your computer.":"您可以从计算机上传 Compose 文件。","You can upload a Dockerfile or a tar archive containing a Dockerfile from your computer. When using a tarball, the root folder will be used as the build":"您可以上传 Dockerfile 或包含 Dockerfile 的 tar 归档文件。当使用 tarball 时，根目录将被用作构建上下文。","You can upload a Dockerfile or a tar archive containing a Dockerfile from your computer. When using a tarball, the root folder will be used as the build context.":"您可以从本地上传 Dockerfile 或包含 Dockerfile 的 tar 压缩包。使用压缩包时，系统会将其根目录作为构建上下文。","You can upload a Manifest file from your computer.":"您可以从计算机上传 Manifest 文件。","You can upload a script file from your computer.":"您可以从计算机上传脚本文件。","You can upload a tar archive containing your images.":"您可以上传包含镜像的 tar 压缩包。","You can upload files from your local computer for referencing in your Dockerfile (using ADD filename) so they are included in your built image.":"您可以从本地计算机上传文件，以便在 Dockerfile 中引用（使用 ADD filename），从而将它们包含在构建的镜像中。","You can use the URL of a git repository.":"您可以使用 git 仓库的 URL。","You cannot change your password when using LDAP authentication.":"使用 LDAP 认证时无法修改密码。","You cannot change your password when using OAuth authentication.":"使用 OAuth 认证时无法修改密码。","You currently have unsaved changes in the editor. Are you sure you want to leave?":"确认","You currently have unsaved changes. Are you sure you want to leave?":"确认","You do not have access to any environment. Please contact your administrator.":"您无权访问任何环境。 请联系您的管理员。","You do not have access to any namespace. Contact your administrator to get access to a namespace.":"您无权访问任何namespace。 请联系您的管理员以访问namespace。","You don't seem to have any teams to add users into. Head over to the":"您目前似乎没有可添加用户的团队。请前往","You have a load balancer enabled in your cluster":"您的集群中已启用负载均衡器","You have no notifications yet.":"您目前暂无通知。","You have not yet created any teams. Head over to the":"你还没有创建任何团队。请前往","You have not yet created any users. Head over to the":"您尚未创建任何用户。请前往","You have set an insecure minimum password length. This could leave your system vulnerable to attack, are you sure?":"您设置了一个不安全的最小密码长度。这可能会使您的系统容易受到攻击，确定吗？","You may optionally set up the GPUs that will be selectable against containers, although 'All GPUs' will always be available.":"您可以选择设置可供容器选择的 GPU，虽然'所有 GPU (All GPUs)' 始终可用。","You may use":"您可以使用","You must specify at least one name for the image.":"您必须至少为镜像指定一个名称。","You must specify at least one team or user.":"您必须指定至少一个团队或用户。","You must specify at least one team.":"您必须指定至少一个团队。","You specify current-context in your kubeconfig":"您在 kubeconfig 中指定当前上下文","You will be logged out after the password change. Do you want to change your password?":"修改","You will not be able to pull any image from the DockerHub registry.":"您将无法从 DockerHub 镜像仓库拉取任何镜像。","You&apos;re about to recreate this container and any non-persisted":"您即将重新创建此容器，任何未持久化的数据都将丢失。此容器将被删除，并使用相同的配置创建新容器。","You're about to re-create this container, any non-persisted data will be lost. This container will be removed and another one will be created using the same configuration.":"您将要重新创建此容器，任何非持久化数据都将丢失。将删除此容器，并使用相同的配置创建另一个容器。","Your authorized pull count quota as a free user is now exceeded.":"您作为免费用户的授权拉取次数配额已耗尽。","Your authorized pull count quota as an anonymous user is now":"您作为匿名用户的拉取次数配额已超出。您将无法从 DockerHub 仓库拉取任何镜像。","Your authorized pull count quota as an anonymous user is now exceeded.":"您作为匿名用户的授权拉取次数配额已耗尽。","Your new password must be at least 8 characters long":"新密码的长度必须至少为8个字符"};

  function buildLower(dict) {
    const has = Object.prototype.hasOwnProperty;
    const lower = {};
    const amb = new Set();
    const keys = Object.keys(dict);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const lk = k.toLowerCase();
      if (lk === k) continue;
      if (has.call(lower, lk)) {
        if (lower[lk] !== dict[k]) amb.add(lk);
      } else lower[lk] = dict[k];
    }
    for (const lk of amb) delete lower[lk];
    return lower;
  }
  const LOWER = buildLower(DICT);

  const UNITS = {
    second: '秒', seconds: '秒', sec: '秒', secs: '秒',
    minute: '分钟', minutes: '分钟', min: '分钟', mins: '分钟',
    hour: '小时', hours: '小时', hr: '小时', hrs: '小时',
    day: '天', days: '天',
    week: '周', weeks: '周',
    month: '个月', months: '个月',
    year: '年', years: '年'
  };
  const zhUnit = (u) => UNITS[u.toLowerCase()] || u;
  const zhNum = (n) => { n = String(n).trim(); return (n === 'a' || n === 'an') ? '1' : n; };

  function durZh(s) {
    return s
      .replace(/\s*\bago\b\s*/gi, '前')
      .replace(/\b(an?|\d+(?:\.\d+)?)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?|secs?|mins?|hrs?)\b/gi,
        (_, n, u) => zhNum(n) + ' ' + zhUnit(u))
      .replace(/\bless than\b/gi, '不足')
      .replace(/\babout\b/gi, '约')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const VERBS = {
    started: '已启动', created: '创建于', updated: '更新于', deployed: '已部署',
    deleted: '已删除', removed: '已移除', refreshed: '刷新于', checked: '检查于',
    synced: '同步于', modified: '修改于', published: '发布于'
  };

  const REGEX_RULES = [
    [/^up\s+(.+?)(?:\s*\((healthy|unhealthy)\))?$/i, (m) =>
      '已运行 ' + durZh(m[1]) + (m[2] ? (m[2].toLowerCase() === 'healthy' ? '（健康）' : '（不健康）') : '')],

    [/^exited\s*\((.+?)\)\s+(.+)$/i, (m) => '已退出 (' + m[1] + ') ' + durZh(m[2])],

    [/^(?:(about|almost|less\s+than)\s+)?(an?\s+|\d+(?:\.\d+)?\s*)(second|minute|hour|day|week|month|year)s?\s+ago$/i, (m) => {
      const pre = m[1]
        ? ({ 'about': '约', 'almost': '将近', 'less than': '不足' }[m[1].toLowerCase().replace(/\s+/g, ' ')] || '')
        : '';
      return (pre ? pre + ' ' : '') + zhNum(m[2]) + ' ' + zhUnit(m[3]) + '前';
    }],

    [/^a few seconds ago$/i, () => '几秒前'],
    [/^just now$/i, () => '刚刚'],

    [/^in\s+(an?\s+|\d+(?:\.\d+)?\s*)(second|minute|hour|day|week|month|year)s?$/i, (m) =>
      zhNum(m[1]) + ' ' + zhUnit(m[2]) + '后'],

    [/^(started|created|updated|deployed|deleted|removed|refreshed|checked|synced|modified|published)\s+(.+)\s+ago$/i, (m) =>
      (VERBS[m[1].toLowerCase()] || m[1]) + ' ' + durZh(m[2]) + '前'],

    [/^(?:\s*(?:an?\s+|\d+(?:\.\d+)?\s+)(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|secs?|mins?|hrs?)\s*)+$/i,
      (m) => durZh(m[0])],

    [/^showing\s+(\d+)\s+(?:to|-|–)\s+(\d+)\s+of\s+(\d+)\s+(entries|items|rows|results|records)$/i, (m) =>
      '显示第 ' + m[1] + ' - ' + m[2] + ' 条，共 ' + m[3] + ' 条'],

    [/^(\d+)\s*-\s*(\d+)\s+of\s+(\d+)$/i, (m) => m[1] + ' - ' + m[2] + ' / 共 ' + m[3]],

    [/^page\s+(\d+)\s+of\s+(\d+)$/i, (m) => '第 ' + m[1] + ' 页，共 ' + m[2] + ' 页'],

    [/^(\d+)\s+of\s+(\d+)\s+selected$/i, (m) => '已选 ' + m[1] + ' / 共 ' + m[2]],
    [/^(\d+)\s+selected$/i, (m) => '已选 ' + m[1]],

    [/^select is focused ,type to refine list, press down to open the menu,?( press left to focus selected values)?$/i,
      (m) => '选择框已获焦点，输入内容可筛选列表，按向下键打开菜单，' + (m[1] ? '按向左键聚焦已选值' : '')],
    [/^tags is focused ,type to refine list, press down to open the menu,?( press left to focus selected values)?$/i,
      (m) => '标签已处于焦点状态，输入内容可筛选列表，按向下键可打开菜单，' + (m[1] ? '按向左键聚焦已选值' : '')],
    [/^(.+?) \(business feature\)$/i, (m) => (lookup(m[1]) || m[1]) + '（商业版）']
  ];

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const CACHE = new Map();
  const hasLower = Object.prototype.hasOwnProperty;
  const WILD_LIST = [];
  const WILD_IGN = [];

  function wildHas(s) { return s.indexOf('*') !== -1 || s.indexOf('?') !== -1; }

  function lookup(raw) {
    const key = norm(raw);
    if (!key || key.length > 300 || !/[A-Za-z]/.test(key)) return null;
    if (USER_DICT.size) { const u = USER_DICT.get(key); if (u) return u; }
    if (CACHE.has(key)) return CACHE.get(key);

    let res = null;
    if (hasLower.call(DICT, key)) {
      res = DICT[key];
    } else if (hasLower.call(LOWER, key.toLowerCase())) {
      res = LOWER[key.toLowerCase()] || null;
    } else {
      if (WILD_LIST.length) res = wildMatchUser(key);
      if (res == null) {
        for (let i = 0; i < REGEX_RULES.length; i++) {
          const m = key.match(REGEX_RULES[i][0]);
          if (m) { res = REGEX_RULES[i][1](m, key); break; }
        }
      }
    }
    if (res != null && res === key) res = null;
    if (CACHE.size > 8000) CACHE.clear();
    CACHE.set(key, res);
    return res;
  }

  const STORE_USER = '__portainerZhUserDict__';
  const STORE_PENDING = '__portainerZhPending__';
  const STORE_IGNORE = '__portainerZhIgnore__';
  const STORE_FAB = '__portainerZhShowFab__';
  const STORE_COLLECT = '__portainerZhCollect__';
  const PENDING_MAX = 800;
  const IGNORE_MAX = 2000;
  const USER_DICT = new Map();
  const PENDING = new Map();
  const IGNORED = new Map();
  let savePendingTimer = 0;
  let collectOn = true;

  function loadCollectPref() {
    try { if (localStorage.getItem(STORE_COLLECT) === '0') collectOn = false; } catch (e) { }
  }

  function wildRe(pat) {
    let out = '';
    let groups = 0;
    for (let i = 0; i < pat.length; i++) {
      const c = pat[i];
      if (c === '*') { out += '(.*)'; groups++; }
      else if (c === '?') { out += '(.)'; groups++; }
      else out += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    return { re: new RegExp('^' + out + '$', 'i'), groups: groups };
  }

  (function () {
    const W = [["* results available.","找到 * 条结果。"],["about * hours","约 * 小时"],["exited - code *","已退出 - 退出码 *"],["* min ago","* 分钟前"],["option *, selected.","已选中选项 *。"],["* result available.","找到 * 条结果。"],["Showed running processes for container *","已显示容器 * 的运行进程"],["Exec instance started*","执行实例已启动*"],["Exec instance created*","执行实例已创建*"],["e.g. *","例如 *"],["* item","* 项"],["* items","* 项"],["* characters","* 个字符"],["Failed creating LDAP connection: LDAP Result Code 200 \"Network Error\": dial tcp: lookup *: no such host","创建 LDAP 连接失败：LDAP 结果码 200 \"网络错误\"：dial tcp: lookup *：找不到对应主机"],["Failed creating LDAP connection: LDAP Result Code 200 \"Network Error\": dial tcp: address *: invalid port","创建 LDAP 连接失败：LDAP 结果代码 200 \"网络错误\"：dial tcp: address *: 无效端口"],["Are you sure you want to remove the selected tag(s)?","您确定要移除选中的标签吗？"],["Container * created","已创建容器 *"],["Container * killed","容器 * 已被终止"],["Container disconnected from * network","容器已断开与 * 网络的连接"],["Image * pulled","已拉取镜像 *"],["Container * stopped","容器 * 已停止"],["Container * deleted","已删除容器 *"],["Container connected to * network","容器已连接至 * 网络"],["Container * renamed","容器 * 已重命名"],["Container * started","容器 * 已启动"]];
    for (let i = 0; i < W.length; i++) {
      (function (pat, zh) {
        const c = wildRe(pat);
        REGEX_RULES.push([c.re, function (m) {
          if (zh.indexOf('*') === -1) return zh;
          let idx = 1;
          return zh.replace(/\*/g, function () { return idx <= c.groups ? (m[idx++] || '') : ''; });
        }]);
      })(W[i][0], W[i][1]);
    }
  })();

  function rebuildWild() {
    WILD_LIST.length = 0;
    WILD_IGN.length = 0;
    USER_DICT.forEach(function (v, k) {
      if (wildHas(k)) { const w = wildRe(k); WILD_LIST.push({ re: w.re, groups: w.groups, zh: v }); }
    });
    IGNORED.forEach(function (v, k) { if (wildHas(k)) WILD_IGN.push(wildRe(k)); });
  }

  function wildMatchUser(key) {
    for (let i = 0; i < WILD_LIST.length; i++) {
      const w = WILD_LIST[i];
      const m = key.match(w.re);
      if (!m) continue;
      let zh = w.zh;
      if (zh.indexOf('*') !== -1) {
        let idx = 1;
        zh = zh.replace(/\*/g, function () { return idx <= w.groups ? (m[idx++] || '') : ''; });
      }
      return zh;
    }
    return null;
  }

  function isIgnoredKey(key) {
    if (IGNORED.has(key)) return true;
    for (let i = 0; i < WILD_IGN.length; i++) if (WILD_IGN[i].re.test(key)) return true;
    return false;
  }

  function purgePendingByWildIgn() {
    if (!WILD_IGN.length) return;
    const victims = [];
    PENDING.forEach(function (ts, pk) {
      for (let i = 0; i < WILD_IGN.length; i++) {
        if (WILD_IGN[i].re.test(pk)) { victims.push(pk); break; }
      }
    });
    for (let i = 0; i < victims.length; i++) PENDING.delete(victims[i]);
  }

  function autoWild(s) {
    return String(s == null ? '' : s)
      .replace(/\b\d{4}-\d{1,2}-\d{1,2}(?:[T ]\d{1,2}:\d{2}(?::\d{2})?)?\b/g, '*')
      .replace(/\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s*\d{4})?\b/gi, '*')
      .replace(/\b\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?(?:\s*\d{4})?\b/gi, '*')
      .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, '*')
      .replace(/\b\d+(?:,\d{3})*(?:\.\d+)?(?:st|nd|rd|th)?\b/gi, '*');
  }

  const hasZh = (s) => { for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c >= 0x4e00 && c <= 0x9fff) return true; } return false; };

  function lsGet(key) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { } }

  function saveUserDict() { const o = {}; USER_DICT.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_USER, o); }
  function savePendingNow() { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_PENDING, o); updateBadge(); }
  function scheduleSavePending() {
    if (savePendingTimer) return;
    savePendingTimer = setTimeout(function () { savePendingTimer = 0; savePendingNow(); }, 1000);
  }

  function loadStores() {
    const u = lsGet(STORE_USER);
    if (u && typeof u === 'object' && !Array.isArray(u)) {
      Object.keys(u).forEach(function (k) { const v = u[k]; if (k && typeof v === 'string' && v) USER_DICT.set(norm(k), v); });
    }
    const p = lsGet(STORE_PENDING);
    if (p && typeof p === 'object' && !Array.isArray(p)) {
      Object.keys(p).forEach(function (k) {
        if (k && typeof p[k] !== 'object' && shouldCollect(k)) PENDING.set(k, Number(p[k]) || 0);
      });
    }
    const g = lsGet(STORE_IGNORE);
    if (g && typeof g === 'object' && !Array.isArray(g)) {
      Object.keys(g).forEach(function (k) { if (k && typeof g[k] !== 'object') IGNORED.set(k, Number(g[k]) || 0); });
    }
    const xp = lsGet(STORE_XPATH);
    if (xp && typeof xp === 'object' && !Array.isArray(xp)) {
      Object.keys(xp).forEach(function (k) { if (k && typeof xp[k] !== 'object') XPATH_IGN.set(k, Number(xp[k]) || 0); });
    }
    rebuildWild();
    rebuildXpathList();
  }

  const MACHINE_RE = /[0-9a-f]{16,}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
  function shouldCollect(s) {
    if (s.length < 2 || s.length > 200) return false;
    if (hasZh(s)) return false;
    if (/\d$/.test(s)) return false;
    if (MACHINE_RE.test(s)) return false;
    if (/^https?:\/\//i.test(s)) return false;
    if (s.replace(/[^A-Za-z]/g, '').length < 2) return false;
    if (/^[\w./~@:+-]*\/[\w./~@:+-]*$/.test(s)) return false;
    if (/^\w+(_\w+)+$/.test(s)) return false;
    if (/^\d[\d.,]*\s?(b|kb|mb|gb|tb|kib|mib|gib|tib)$/i.test(s)) return false;
    return true;
  }

  function isHiddenEl(el) {
    if (el.hidden) return true;
    if (typeof el.checkVisibility === 'function') {
      try { return !el.checkVisibility({ checkVisibilityCSS: true }); } catch (eIgn) { }
    }
    try {
      for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
        const cs = window.getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
      }
    } catch (eCs) {  }
    return false;
  }

  function collectPending(raw, el) {
    if (!collectOn) return;
    const key = norm(raw);
    if (!key || USER_DICT.has(key) || isIgnoredKey(key) || PENDING.has(key) || !shouldCollect(key)) return;
    if (el && el.nodeType === 1 && isHiddenEl(el)) return;
    PENDING.set(key, Date.now());
    if (PENDING.size > PENDING_MAX) {
      let excess = PENDING.size - PENDING_MAX;
      for (const k of PENDING.keys()) { if (excess <= 0) break; PENDING.delete(k); excess--; }
    }
    updateBadge();
    scheduleSavePending();
  }

  function addUserTranslation(en, zh, nosave) {
    const k = norm(String(en == null ? '' : en));
    const v = String(zh == null ? '' : zh).trim();
    if (!k || !v || k === v || !/[A-Za-z]/.test(k) || k.length > 300 || v.length > 300) return false;
    USER_DICT.delete(k);
    USER_DICT.set(k, v);
    rebuildWild();
    PENDING.delete(k);
    if (WILD_LIST.length) {
      const victims = [];
      PENDING.forEach(function (ts, pk) { if (wildMatchUser(pk) != null) victims.push(pk); });
      for (let i = 0; i < victims.length; i++) PENDING.delete(victims[i]);
    }
    CACHE.clear();
    if (!nosave) { saveUserDict(); savePendingNow(); }
    return true;
  }

  function removeUserTranslation(en) {
    const k = norm(String(en == null ? '' : en));
    if (!USER_DICT.delete(k)) return false;
    rebuildWild();
    CACHE.clear();
    saveUserDict();
    return true;
  }

  function saveIgnore() { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_IGNORE, o); }

  function ignoreKeys(keys) {
    let n = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = norm(String(keys[i] == null ? '' : keys[i]));
      if (!k) continue;
      PENDING.delete(k);
      if (!IGNORED.has(k)) { IGNORED.set(k, Date.now()); n++; }
    }
    if (IGNORED.size > IGNORE_MAX) {
      let excess = IGNORED.size - IGNORE_MAX;
      for (const k of IGNORED.keys()) { if (excess <= 0) break; IGNORED.delete(k); excess--; }
    }
    rebuildWild();
    purgePendingByWildIgn();
    if (n) saveIgnore();
    savePendingNow();
    return n;
  }

  function addIgnorePattern(pat) {
    const k = norm(String(pat == null ? '' : pat));
    if (!k || k.length > 300) return false;
    IGNORED.set(k, Date.now());
    rebuildWild();
    purgePendingByWildIgn();
    saveIgnore();
    savePendingNow();
    return true;
  }

  function removeIgnorePattern(pat) {
    const k = norm(String(pat == null ? '' : pat));
    if (!IGNORED.delete(k)) return false;
    rebuildWild();
    saveIgnore();
    return true;
  }

  const STORE_XPATH = '__portainerZhXPath__';
  const XPATH_MAX = 200;
  const XPATH_IGN = new Map();
  const XPATH_LIST = [];
  const XPATH_HITS = new Set();
  const XPATH_BUILTIN = ["/html/body/div/div[2]/div/div/docker-stacks-datatable/div/section/div/div/div[2]/table/tbody/tr[*]/td[2]/a","/html/body/div/div[2]/div/div/docker-stacks-datatable/div/section/div/div/div[2]/table/tbody/tr[*]/td[5]","/html/body/div/div[2]/div/div/docker-stacks-datatable/div/section/div/div/div[2]/table/tbody/tr[*]/td[6]","/html/body/div/div[2]/div/div/host-view/host-overview/host-details-panel/div/div/section/div[2]/div/table/tbody/tr[*]/td[2]","/html/body/div/div[2]/div/div/host-view/host-overview/engine-details-panel/div/div/rd-widget/div/rd-widget-body/div/div/table/tbody/tr[*]/td[2]","/html/body/div/div[2]/div/div/containers-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[2]/a","/html/body/div/div[2]/div/div/containers-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[5]","/html/body/div/div[2]/div/div/images-list-view/div[3]/div/section/div[2]/div/form/div/div[2]/div/div[1]/span[1]","/html/body/div/div[2]/div/div/images-list-view/div[4]/section/div/div/div[2]/table/tbody/tr[*]/td[3]","/html/body/div/div[2]/div/div/networks-list-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[5]","/html/body/div/div[2]/div/div/networks-list-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[4]","/html/body/div/div[2]/div/div/networks-list-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[6]","/html/body/div/div[2]/div/div/networks-list-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[3]/a","/html/body/div/div[2]/div/div/div[2]/div/rd-widget/div/rd-widget-body/div/div/table/tbody/tr[*]/td[1]/a","/html/body/div/div[2]/div/div/div[2]/div/rd-widget/div/rd-widget-body/div/div/table/tbody/tr[*]/td[3]","/html/body/div/div[2]/div/div/registries-view/div[4]/section/div/div/div[2]/table/tbody/tr[*]/td[2]/a","/html/body/div/div[2]/div/div/registries-view/div[4]/section/div/div/div[2]/table/tbody/tr[*]/td[3]","/html/body/div/div[2]/div/div/environment-registries-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[2]","/html/body/div/div[2]/div/div/environment-registries-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[1]","/html/body/div/div[2]/div/div/docker-container-inspect-view/div[3]/div/section/div[2]","/html/body/div/div[2]/div/div/environment-registries-view/div[3]/section/div/div/div[2]/table/tbody/tr[*]/td[2]/span"];
  const XPATH_BUILTIN_TIP = '内置规则：随脚本分发、不依赖本地存储，对所有页面生效；"清空 XPath"不会清除内置规则';
  let XPATH_DIRTY = true;
  let XPATH_TS = 0;

  function saveXPath() { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_XPATH, o); }

  function normXpathExpr(expr) {
    return String(expr).replace(/([a-zA-Z][a-zA-Z0-9_-]*|\*)\[\*\]/g, '$1');
  }

  function normBuiltinXpath(expr) {
    return normXpathExpr(String(expr)
      .replace(/^\/html\/body\/div\[\d+\]\//, '/html/body/div/')
      .replace(/\/tr\[\d+\]\//g, '/tr[*]/'));
  }

  function rebuildXpathList() {
    XPATH_LIST.length = 0;
    XPATH_IGN.forEach(function (v, k) {
      const ex = normXpathExpr(k);
      try { document.createExpression(ex, null); XPATH_LIST.push(ex); } catch (e) {  }
    });
    for (let i = 0; i < XPATH_BUILTIN.length; i++) {
      try { document.createExpression(XPATH_BUILTIN[i], null); XPATH_LIST.push(XPATH_BUILTIN[i]); } catch (e) {  }
    }
    XPATH_HITS.clear();
    XPATH_DIRTY = true;
    XPATH_TS = 0;
  }

  function evalXpathHits() {
    XPATH_DIRTY = false;
    XPATH_TS = Date.now();
    XPATH_HITS.clear();
    if (!XPATH_LIST.length) return;
    for (let i = 0; i < XPATH_LIST.length; i++) {
      try {
        const r = document.evaluate(XPATH_LIST[i], document, null, 7, null);
        for (let j = 0; j < r.snapshotLength; j++) {
          const el = r.snapshotItem(j);
          if (el && el.nodeType === 1) XPATH_HITS.add(el);
        }
      } catch (e) {  }
    }
    if (purgePendingUnderHits()) savePendingNow();
  }

  function xpathFresh() {
    if (!XPATH_LIST.length) return;
    const now = Date.now();
    if (XPATH_DIRTY ? (now - XPATH_TS >= 250) : (now - XPATH_TS >= 1500)) evalXpathHits();
  }

  function xpathSkipped(el) {
    if (!XPATH_LIST.length || !el) return false;
    xpathFresh();
    for (let e = el; e; e = e.parentElement) if (XPATH_HITS.has(e)) return true;
    return false;
  }

  function purgePendingUnderHits() {
    if (!XPATH_HITS.size || !PENDING.size) return 0;
    const victims = new Set();
    XPATH_HITS.forEach(function (el) {
      try {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        while (w.nextNode()) {
          const t = norm(w.currentNode.nodeValue || '');
          if (t && PENDING.has(t)) victims.add(t);
        }
      } catch (e) {  }
    });
    let n = 0;
    victims.forEach(function (t) { PENDING.delete(t); n++; });
    return n;
  }

  function countXpathHits(expr) {
    try { return document.evaluate(normXpathExpr(expr), document, null, 7, null).snapshotLength; } catch (e) { return -1; }
  }

  function addXPathIgnore(path) {
    const k = String(path == null ? '' : path).trim();
    if (!k || k.length > 500 || !/^[(\//]/.test(k)) return false;
    try { document.createExpression(normXpathExpr(k), null); } catch (e) { return false; }
    XPATH_IGN.set(k, Date.now());
    if (XPATH_IGN.size > XPATH_MAX) {
      let excess = XPATH_IGN.size - XPATH_MAX;
      for (const dk of XPATH_IGN.keys()) { if (excess <= 0) break; XPATH_IGN.delete(dk); excess--; }
    }
    rebuildXpathList();
    evalXpathHits();
    purgePendingUnderHits();
    saveXPath();
    savePendingNow();
    translateAll();
    return true;
  }

  function removeXPathIgnore(path) {
    const k = String(path == null ? '' : path).trim();
    if (!XPATH_IGN.delete(k)) return false;
    rebuildXpathList();
    saveXPath();
    translateAll();
    return true;
  }

  function clearXPathIgnores() {
    const n = XPATH_IGN.size;
    if (!n) return 0;
    XPATH_IGN.clear();
    rebuildXpathList();
    evalXpathHits();
    saveXPath();
    savePendingNow();
    translateAll();
    return n;
  }

  function buildXpath(el) {
    if (!(el && el.nodeType === 1)) return '';
    const segs = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      let before = 0, after = 0;
      for (let s = e.previousElementSibling; s; s = s.previousElementSibling) if (s.tagName === e.tagName) before++;
      for (let s = e.nextElementSibling; s; s = s.nextElementSibling) if (s.tagName === e.tagName) after++;
      const tag = e.tagName.toLowerCase();
      segs.unshift((e === document.documentElement || tag === 'body' || (!before && !after)) ? tag : tag + '[' + (before + 1) + ']');
    }
    return '/' + segs.join('/');
  }

  function findTextElement(text) {
    const t = norm(String(text == null ? '' : text));
    if (!t || !document.body) return null;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.closest && n.closest('.ptz-ui')) return NodeFilter.FILTER_REJECT;
        for (let i = 0; i < n.childNodes.length; i++) {
          const c = n.childNodes[i];
          if (c.nodeType === 3 && norm(c.nodeValue || '') === t) return NodeFilter.FILTER_ACCEPT;
        }
        return n.childNodes.length ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_REJECT;
      }
    });
    return walker.nextNode();
  }

  function xpathForText(text) {
    const n = findTextElement(text);
    return n ? buildXpath(n) : '';
  }

  function isElVisible(el) {
    if (typeof el.checkVisibility === 'function') {
      try { return el.checkVisibility(); } catch (eIgn) {  }
    }
    if (el.getClientRects) return el.getClientRects().length > 0;
    return true;
  }

  function scrollToElCenter(el) {
    if (typeof el.scrollIntoView !== 'function') return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }); }
    catch (e) { try { el.scrollIntoView(); } catch (e2) {  } }
  }

  function flashHighlightEl(el) {
    const prev = el.__ptzHlPrev != null ? el.__ptzHlPrev : el.style.boxShadow;
    el.__ptzHlPrev = prev;
    if (el.__ptzHlTimer) clearTimeout(el.__ptzHlTimer);
    el.style.boxShadow = '0 0 0 3px #f5a623, 0 0 16px 5px rgba(245,166,35,.55)';
    el.__ptzHlTimer = setTimeout(function () {
      el.style.boxShadow = el.__ptzHlPrev;
      delete el.__ptzHlPrev;
      el.__ptzHlTimer = 0;
    }, 2000);
  }

  function highlightTextOnPage(text) {
    const el = findTextElement(text);
    if (!el) { setHint('未能在当前页面找到该文本（元素可能已卸载或已被页面重绘替换）'); return false; }
    if (!isElVisible(el)) { setHint('已找到元素但它当前不可见（隐藏区域），无法高亮'); return false; }
    scrollToElCenter(el);
    flashHighlightEl(el);
    setHint('已定位文本所在元素，高亮显示 2 秒');
    return true;
  }

  function highlightXpathOnPage(expr) {
    const ex = normXpathExpr(String(expr == null ? '' : expr));
    let hits = -1, el = null;
    try {
      const r = document.evaluate(ex, document, null, 7, null);
      hits = r.snapshotLength;
      for (let j = 0; j < hits; j++) {
        const n = r.snapshotItem(j);
        if (n && n.nodeType === 1 && !(n.closest && n.closest('.ptz-ui'))) { el = n; break; }
      }
    } catch (e) { hits = -1; }
    if (!el) {
      setHint(hits === 0 ? '该 XPath 当前未命中任何元素（路径与页面结构不一致，或元素尚未渲染）'
        : hits > 0 ? '未能定位：命中的节点不是元素或位于脚本面板内'
        : 'XPath 求值失败：表达式无效或页面环境异常');
      return false;
    }
    if (!isElVisible(el)) { setHint('已命中元素但它当前不可见（隐藏区域），无法高亮'); return false; }
    scrollToElCenter(el);
    flashHighlightEl(el);
    setHint('已定位 XPath 命中的首个元素（共命中 ' + hits + ' 个），高亮显示 2 秒');
    return true;
  }

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'PRE', 'CODE', 'TEXTAREA',
    'IFRAME', 'CANVAS', 'SVG', 'OBJECT', 'EMBED', 'KBD', 'SAMP', 'VAR', 'MATH'
  ]);
  const SKIP_SELECTOR = '.ptz-ui, .cm-editor, .CodeMirror, .monaco-editor, [contenteditable="true"], [contenteditable=""]';
  const SKIP_CLOSEST = SKIP_SELECTOR +
    ', script, style, noscript, template, pre, code, textarea, iframe, canvas, svg, kbd, samp, var, math, object, embed';
  function isSkippedNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    if (el.closest(SKIP_CLOSEST)) return true;
    return xpathSkipped(el);
  }
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-original-title'];

  const YAML_SHAPE_RE = /^[a-z0-9_.-]+:(\s|$)/;
  const YAML_LIST_RE = /^-\s+\S/;

  function translateAttr(el, name) {
    const v = el.getAttribute(name);
    if (!v || v.length > 300 || !/[A-Za-z]/.test(v)) return;
    const t = lookup(v);
    if (t && t !== v) el.setAttribute(name, t);
  }

  function translateText(node) {
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 300 || !/[A-Za-z]/.test(trimmed)) return;
    if (YAML_SHAPE_RE.test(trimmed) || YAML_LIST_RE.test(trimmed)) return;
    const t = lookup(raw);
    if (!t) { collectPending(raw, node.parentElement); return; }
    const lead = raw.slice(0, raw.length - raw.trimStart().length);
    const trail = raw.slice(raw.trimEnd().length);
    const next = lead + t + trail;
    if (next !== raw) node.nodeValue = next;
  }

  function translateSubtree(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!isSkippedNode(root)) translateText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.closest(SKIP_CLOSEST) || xpathSkipped(root)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === 3) return NodeFilter.FILTER_ACCEPT;
        if (SKIP_TAGS.has(node.tagName)) return NodeFilter.FILTER_REJECT;
        if (node.matches(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        if (XPATH_LIST.length && XPATH_HITS.has(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.root;
    do {
      if (n.nodeType === 3) translateText(n);
      else for (let i = 0; i < ATTRS.length; i++) if (n.hasAttribute(ATTRS[i])) translateAttr(n, ATTRS[i]);
    } while ((n = walker.nextNode()));
  }

  let scanning = false;
  function scanMutations(mutations) {
    if (scanning) return;
    if (XPATH_LIST.length) {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type !== 'childList') continue;
        let structural = false;
        for (let j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) { structural = true; break; }
        if (!structural) {
          for (let j = 0; j < m.removedNodes.length; j++) if (m.removedNodes[j].nodeType === 1) { structural = true; break; }
        }
        if (structural) { evalXpathHits(); break; }
      }
    }
    scanning = true;
    try {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'characterData') {
          if (!isSkippedNode(m.target)) translateText(m.target);
          continue;
        }
        if (m.type === 'attributes') {
          if (m.target.nodeType === 1 && m.attributeName && !isSkippedNode(m.target))
            translateAttr(m.target, m.attributeName);
          continue;
        }
        const added = m.addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n.nodeType === 3) { if (!isSkippedNode(n)) translateText(n); }
          else if (n.nodeType === 1) translateSubtree(n);
        }
      }
    } finally {
      scanning = false;
    }
  }

  const observer = new MutationObserver(scanMutations);
  let observed = false;

  function observe() {
    if (observed) return;
    observed = true;
    observer.observe(document.documentElement || document, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function translateAll() {
    if (XPATH_LIST.length) { XPATH_DIRTY = true; XPATH_TS = 0; }
    try { translateSubtree(document.documentElement); } catch (e) {  }
  }

  function boot() {
    if (!document.documentElement) {
      document.addEventListener('readystatechange', function onRsc() {
        if (!document.documentElement) return;
        document.removeEventListener('readystatechange', onRsc);
        observe();
        if (document.readyState !== 'loading') translateAll();
        else document.addEventListener('DOMContentLoaded', translateAll, { once: true });
      });
      return;
    }
    observe();
    if (document.readyState !== 'loading') translateAll();
    else document.addEventListener('DOMContentLoaded', translateAll, { once: true });
  }

  let panelEl = null, fabEl = null, badgeEl = null, fileInput = null;
  let listScrollEl = null;
  let searchInputEl = null, cntPendingEl = null, cntUserEl = null, cntBuiltinEl = null, cntIgnoreEl = null;
  let btnSearchIgnore = null;
  let addRowUserEl = null, addRowIgnoreEl = null, addEnInputEl = null, addZhInputEl = null, addPatInputEl = null;
  let btnClearPendingEl = null, btnIgnoreAllEl = null, btnClearIgnoreEl = null, btnClearDictEl = null;
  let btnClearXpathEl = null;
  let btnCollectEl = null;
  let btnFabEl = null;
  let activeTab = 'pending';
  let hintTimer = 0;
  let fabVisible = false;
  let menuApi = null, menuIdFab = null, menuIdCollect = null;
  let builtinShown = 200, lastQuery = null;
  const TAB_BTNS = {};

  const UI_CSS = [
    '#ptz-fab{position:fixed;right:22px;bottom:22px;width:46px;height:46px;border-radius:50%;',
    'background:linear-gradient(135deg,#2f7ce1,#245bb3);color:#fff;font-size:20px;font-weight:700;',
    'display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2147483600;',
    'box-shadow:0 4px 14px rgba(0,0,0,.35);user-select:none;font-family:Segoe UI,Microsoft YaHei,sans-serif;}',
    '#ptz-fab:hover{transform:scale(1.05);}',
    '#ptz-fab,#ptz-panel{pointer-events:auto!important;}',
    '#ptz-fab .ptz-fab-ico{line-height:1;pointer-events:none;}',
    '.ptz-badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;',
    'border-radius:10px;background:#e5484d;color:#fff;font-size:12px;font-weight:600;',
    'display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.4);}',
    '#ptz-panel{position:fixed;right:22px;bottom:78px;width:480px;max-width:calc(100vw - 44px);',
    'height:640px;max-height:calc(100vh - 110px);background:#171b24;color:#dfe3ea;',
    'border:1px solid #2c3342;border-radius:12px;box-shadow:0 16px 48px rgba(0,0,0,.5);',
    'display:flex;flex-direction:column;font-size:13px;line-height:1.5;overflow:hidden;z-index:2147483601;',
    'font-family:Segoe UI,Microsoft YaHei,sans-serif;}',
    '#ptz-panel[hidden]{display:none!important;}',
    '.ptz-badge[hidden]{display:none!important;}',
    '.ptz-btn[hidden]{display:none!important;}',
    '.ptz-ui[hidden]{display:none!important;}',
    '#ptz-file{display:none!important;position:absolute;left:-9999px;}',
    '#ptz-panel .ptz-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #2c3342;}',
    '#ptz-panel .ptz-title{font-size:14px;font-weight:600;}',
    '#ptz-panel .ptz-head-btns{display:flex;gap:6px;}',
    '.ptz-btn{background:#2a3342;color:#dfe3ea;border:1px solid #3a455a;border-radius:6px;padding:4px 10px;',
    'cursor:pointer;font-size:12px;white-space:nowrap;font-family:inherit;}',
    '.ptz-btn:hover{background:#33405a;}',
    '.ptz-save{background:#245bb3;border-color:#2f7ce1;}',
    '.ptz-save:hover{background:#2f7ce1;}',
    '.ptz-btn.ptz-off{color:#e8a75c;border-color:#5c4a33;}',
    '.ptz-del{color:#ff9b9b;}',
    '#ptz-panel .ptz-tabs{display:flex;border-bottom:1px solid #2c3342;}',
    '#ptz-panel .ptz-tabs button{flex:1;background:none;border:none;color:#9aa3b2;padding:9px 0;cursor:pointer;font-size:13px;font-family:inherit;}',
    '#ptz-panel .ptz-tabs button.active{color:#fff;border-bottom:2px solid #2f7ce1;}',
    '#ptz-panel .ptz-search{display:flex;gap:6px;align-items:center;padding:8px 14px;border-bottom:1px solid #232936;}',
    '#ptz-panel .ptz-search .ptz-input{flex:1;min-width:0;box-sizing:border-box;}',
    '.ptz-input{flex:1;background:#20262f;border:1px solid #333c4d;border-radius:6px;color:#e8e8e8;',
    'padding:5px 8px;font-size:13px;outline:none;font-family:inherit;min-width:0;}',
    '.ptz-input:focus{border-color:#2f7ce1;}',
    '#ptz-panel .ptz-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;}',
    '.ptz-row{padding:10px 14px;border-bottom:1px solid #232936;}',
    '.ptz-en{color:#8ab4f8;word-break:break-all;font-family:Consolas,Menlo,monospace;font-size:12px;margin-bottom:6px;}',
    '.ptz-menu{display:flex;flex-direction:column;align-items:flex-end;gap:3px;margin-top:6px;}',
    '.ptz-menu[hidden]{display:none!important;}',
    '.ptz-menu .ptz-btn{text-align:right;}',
    '.ptz-edit{display:flex;gap:6px;}',
    '.ptz-add{display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid #232936;background:#1c2230;}',
    '#ptz-panel .ptz-foot{display:flex;gap:8px;align-items:center;padding:8px 14px;border-top:1px solid #2c3342;}',
    '#ptz-panel .ptz-hint{flex:1;color:#7a8394;font-size:11px;}',
    '.ptz-empty{padding:40px 20px;text-align:center;color:#7a8394;}',
    '.ptz-more{padding:10px;text-align:center;color:#7a8394;font-size:12px;}',
    '.ptz-add[hidden]{display:none!important;}',
    '.ptz-wtag{display:inline-block;margin-left:6px;padding:0 5px;border-radius:4px;background:#24344d;color:#8ab4f8;font-size:10px;vertical-align:1px;}',
    '.ptz-wtag[title]{cursor:help;}',
    '.ptz-zh{color:#c9cfdb;flex:1;min-width:0;word-break:break-all;}'
  ].join('\n');

  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function updateBadge() {
    if (!badgeEl) return;
    badgeEl.textContent = String(PENDING.size);
    badgeEl.hidden = PENDING.size === 0;
  }

  function setHint(msg) {
    const el = document.getElementById('ptz-hint');
    if (!el) return;
    el.textContent = msg || '';
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { el.textContent = ''; hintTimer = 0; }, 4000);
  }

  function makePendingRow(en) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    row.appendChild(h('div', 'ptz-en', en));
    const edit = h('div', 'ptz-edit');
    const input = h('input', 'ptz-input', '');
    input.type = 'text';
    input.placeholder = '输入中文翻译…';
    const btnSave = h('button', 'ptz-btn ptz-save', '保存');
    const btnDel = h('button', 'ptz-btn ptz-del', '忽略');
    const btnLoc = h('button', 'ptz-btn', '定位');
    btnLoc.title = '在页面中定位该文本所在元素：滚动到可视区并高亮显示 2 秒（每次点击重新查找，React 重绘后仍可用）';
    btnLoc.addEventListener('click', function () { highlightTextOnPage(en); });
    const menu = h('div', 'ptz-menu');
    menu.hidden = true;
    function menuItem(label, tip, fn) {
      const b = h('button', 'ptz-btn', label);
      b.title = tip;
      b.addEventListener('click', fn);
      return b;
    }
    menu.appendChild(menuItem('转自定义', '把英文填充到"自定义"输入框并切换过去（含数字可先点 N→* 转通配符）', function () {
      if (addEnInputEl) addEnInputEl.value = en;
      if (addZhInputEl) addZhInputEl.value = '';
      switchTab('user');
      if (addEnInputEl) addEnInputEl.focus();
      setHint(/\d/.test(en) ? '已填充到自定义：可先点 N→* 把数字转为通配符（译文数字同步转换），再输入译文添加'
                            : '已填充到自定义输入框，输入译文后点"添加"');
    }));
    menu.appendChild(menuItem('转忽略', '把英文填充到"已忽略"输入框并切换过去（可改成通配符后再添加）', function () {
      if (addPatInputEl) addPatInputEl.value = en;
      switchTab('ignore');
      if (addPatInputEl) addPatInputEl.focus();
      setHint('已填充到忽略输入框：可把数字等改成 * 后再添加，命中同类文本');
    }));
    menu.appendChild(menuItem('转 XPath', '定位当前页面包含该文本的元素，生成 XPath 填入"已忽略"输入框（行序号如 tr[2] 改成 tr[*] 可忽略所有行同位置元素）', function () {
      const px = xpathForText(en);
      if (!px) { setHint('未能在当前页面定位到该文本，无法生成 XPath（元素可能已卸载）'); return; }
      if (addPatInputEl) addPatInputEl.value = px;
      switchTab('ignore');
      if (addPatInputEl) addPatInputEl.focus();
      setHint('已生成 XPath（当前命中 ' + countXpathHits(px) + ' 个元素）：可直接点"忽略"；把行序号改成 [*] 可忽略所有行');
    }));
    const btnMore = h('button', 'ptz-btn ptz-morebtn', '▾');
    btnMore.title = '悬浮此按钮或点击展开更多操作：转自定义 / 转忽略 / 转 XPath（鼠标移出所在行自动收起）';
    function setMenuOpen(open) {
      if (open) {
        if (panelEl) {
          const openMenus = panelEl.querySelectorAll('.ptz-menu:not([hidden])');
          for (let i = 0; i < openMenus.length; i++) {
            if (openMenus[i] !== menu) {
              openMenus[i].hidden = true;
              const t = openMenus[i].parentElement.querySelector('.ptz-morebtn');
              if (t) t.textContent = '▾';
            }
          }
        }
        menu.hidden = false;
        btnMore.textContent = '▴';
      } else {
        menu.hidden = true;
        btnMore.textContent = '▾';
      }
    }
    btnMore.addEventListener('mouseenter', function () { if (menu.hidden) setMenuOpen(true); });
    btnMore.addEventListener('click', function () { setMenuOpen(menu.hidden); });
    row.addEventListener('mouseleave', function () { if (!menu.hidden) setMenuOpen(false); });
    btnSave.addEventListener('click', function () {
      if (addUserTranslation(en, input.value)) {
        translateAll();
        if (/\d/.test(en)) setHint('提示：含数字的文本可在"自定义"页签用 N→* 转为通配符，匹配同类文本');
        renderPanel();
      }
      else { input.style.borderColor = '#e5484d'; input.focus(); }
    });
    btnDel.addEventListener('click', function () {
      ignoreKeys([en]);
      setHint('已移入"已忽略"，可在已忽略页签恢复');
      renderPanel();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnSave.click(); });
    edit.appendChild(input);
    edit.appendChild(btnSave);
    edit.appendChild(btnDel);
    edit.appendChild(btnLoc);
    edit.appendChild(btnMore);
    row.appendChild(edit);
    row.appendChild(menu);
    return row;
  }

  function makeUserRow(en, zh) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    if (wildHas(en)) enLine.appendChild(h('span', 'ptz-wtag', '通配'));
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    const input = h('input', 'ptz-input', '');
    input.type = 'text';
    input.value = zh;
    const btnSave = h('button', 'ptz-btn ptz-save', '保存');
    const btnDel = h('button', 'ptz-btn ptz-del', '删除');
    btnSave.addEventListener('click', function () {
      if (addUserTranslation(en, input.value)) { translateAll(); renderPanel(); }
      else { input.style.borderColor = '#e5484d'; input.focus(); }
    });
    btnDel.addEventListener('click', function () {
      removeUserTranslation(en);
      translateAll();
      renderPanel();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnSave.click(); });
    edit.appendChild(input);
    edit.appendChild(btnSave);
    edit.appendChild(btnDel);
    row.appendChild(edit);
    return row;
  }

  function makeIgnoreRow(en, mode) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    if (mode === 2) {
      const tag = h('span', 'ptz-wtag', 'XPath 内置');
      tag.title = XPATH_BUILTIN_TIP;
      enLine.appendChild(tag);
    } else if (mode === 1) enLine.appendChild(h('span', 'ptz-wtag', 'XPath'));
    else if (wildHas(en)) enLine.appendChild(h('span', 'ptz-wtag', '通配'));
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    if (mode !== 0) {
      const btnLoc = h('button', 'ptz-btn', '定位');
      btnLoc.title = '在页面中定位该规则命中的首个元素：滚动到可视区并高亮显示 2 秒（规则命中区域内的文本保持原文不翻译）';
      btnLoc.addEventListener('click', function () { highlightXpathOnPage(en); });
      edit.appendChild(btnLoc);
    }
    if (mode !== 2) {
      const btnForget = h('button', 'ptz-btn ptz-del', '彻底删除');
      btnForget.addEventListener('click', function () {
        if (mode === 1) removeXPathIgnore(en); else removeIgnorePattern(en);
        renderPanel();
      });
      if (mode === 0 && !wildHas(en)) {
        const btnRestore = h('button', 'ptz-btn ptz-save', '恢复');
        btnRestore.addEventListener('click', function () {
          removeIgnorePattern(en);
          PENDING.set(en, Date.now());
          savePendingNow();
          renderPanel();
        });
        edit.appendChild(btnRestore);
      }
      edit.appendChild(btnForget);
    }
    row.appendChild(edit);
    return row;
  }

  function makeAddRowCustom() {
    const add = h('div', 'ptz-add');
    const enInput = h('input', 'ptz-input', '');
    enInput.type = 'text';
    enInput.placeholder = '英文原文（支持 * / ?）';
    const zhInput = h('input', 'ptz-input', '');
    zhInput.type = 'text';
    zhInput.placeholder = '中文译文';
    const btnWild = h('button', 'ptz-btn', 'N→*');
    btnWild.title = '把英文中的数字/日期自动转换为通配符 *（如 "Up 2 hours" → "Up * hours"）；译文有内容时同步转换，与英文通配符按顺序对应';
    btnWild.addEventListener('click', function () {
      const before = enInput.value;
      enInput.value = autoWild(before);
      if (enInput.value !== before && zhInput.value) zhInput.value = autoWild(zhInput.value);
    });
    const btnAdd = h('button', 'ptz-btn ptz-save', '添加');
    function submit() {
      if (addUserTranslation(enInput.value, zhInput.value)) {
        translateAll();
        enInput.value = '';
        zhInput.value = '';
        renderPanel();
        setHint('已添加自定义词条');
      } else {
        enInput.style.borderColor = '#e5484d';
        enInput.focus();
      }
    }
    btnAdd.addEventListener('click', submit);
    enInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') zhInput.focus(); });
    zhInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    add.appendChild(enInput);
    add.appendChild(zhInput);
    add.appendChild(btnWild);
    add.appendChild(btnAdd);
    addEnInputEl = enInput;
    addZhInputEl = zhInput;
    return add;
  }

  function makeAddRowIgnore() {
    const add = h('div', 'ptz-add');
    const patInput = h('input', 'ptz-input', '');
    patInput.type = 'text';
    patInput.placeholder = '英文 / 通配符 / XPath（以 / 开头，tr[*] 匹配所有行）';
    const btnWild = h('button', 'ptz-btn', 'N→*');
    btnWild.title = '把数字/日期自动转换为通配符 *（仅对文本规则有效）';
    btnWild.addEventListener('click', function () {
      if (/^[(\//]/.test(patInput.value.trim())) { setHint('XPath 规则不需要转换通配符'); return; }
      patInput.value = autoWild(patInput.value);
    });
    const btnAdd = h('button', 'ptz-btn ptz-save', '忽略');
    btnAdd.addEventListener('click', function () {
      if (/^[(\//]/.test(patInput.value.trim())) {
        if (addXPathIgnore(patInput.value)) {
          const n = countXpathHits(patInput.value.trim());
          patInput.value = '';
          renderPanel();
          setHint(n > 0
            ? '已添加 XPath 忽略规则：命中 ' + n + ' 个元素，区域内文本保持原文不收集（已翻译的文本待页面刷新后恢复）'
            : '已添加 XPath 忽略规则：当前未命中任何元素——路径与页面结构不一致，或元素尚未渲染（出现后自动生效）');
        } else {
          patInput.style.borderColor = '#e5484d';
          setHint('XPath 语法无效');
          patInput.focus();
        }
      } else if (addIgnorePattern(patInput.value)) {
        patInput.value = '';
        renderPanel();
        setHint('已添加忽略规则，命中的未翻译条目已移除');
      } else {
        patInput.style.borderColor = '#e5484d';
        patInput.focus();
      }
    });
    patInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnAdd.click(); });
    add.appendChild(patInput);
    add.appendChild(btnWild);
    add.appendChild(btnAdd);
    addPatInputEl = patInput;
    return add;
  }

  function makeBuiltRow(en, zh) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    row.appendChild(h('div', 'ptz-en', en));
    const edit = h('div', 'ptz-edit');
    const zhSpan = h('span', 'ptz-zh', zh);
    const btnCopy = h('button', 'ptz-btn', '复制');
    btnCopy.title = '复制到自定义词库（自定义优先级高于内置，可修改后保存）';
    btnCopy.addEventListener('click', function () {
      if (addUserTranslation(en, zh)) {
        translateAll();
        if (addEnInputEl) addEnInputEl.value = en;
        if (addZhInputEl) addZhInputEl.value = zh;
        switchTab('user');
        setHint('已复制到自定义词库，可修改译文后点"添加"覆盖');
      } else {
        setHint('复制失败：译文为空或与原文相同');
      }
    });
    edit.appendChild(zhSpan);
    edit.appendChild(btnCopy);
    row.appendChild(edit);
    return row;
  }

  function switchTab(name) {
    activeTab = name;
    builtinShown = 200;
    for (const k in TAB_BTNS) {
      if (Object.prototype.hasOwnProperty.call(TAB_BTNS, k)) TAB_BTNS[k].classList.toggle('active', k === name);
    }
    renderPanel();
  }

  function renderPanel() {
    if (!panelEl || panelEl.hidden) return;
    if (cntPendingEl) cntPendingEl.textContent = String(PENDING.size);
    if (cntUserEl) cntUserEl.textContent = String(USER_DICT.size);
    if (cntBuiltinEl) cntBuiltinEl.textContent = String(Object.keys(DICT).length);
    if (cntIgnoreEl) cntIgnoreEl.textContent = String(IGNORED.size + XPATH_IGN.size);
    const listEl = panelEl.querySelector('.ptz-list');
    if (!listEl) return;
    const q = (searchInputEl && searchInputEl.value ? searchInputEl.value : '').trim().toLowerCase();
    if (q !== lastQuery) { builtinShown = 200; lastQuery = q; }
    if (addRowUserEl) addRowUserEl.hidden = activeTab !== 'user';
    if (addRowIgnoreEl) addRowIgnoreEl.hidden = activeTab !== 'ignore';
    if (btnClearPendingEl) btnClearPendingEl.hidden = activeTab !== 'pending';
    if (btnIgnoreAllEl) btnIgnoreAllEl.hidden = activeTab !== 'pending';
    if (btnClearIgnoreEl) btnClearIgnoreEl.hidden = activeTab !== 'ignore';
    if (btnClearXpathEl) btnClearXpathEl.hidden = activeTab !== 'ignore' || XPATH_IGN.size === 0;
    if (btnClearDictEl) btnClearDictEl.hidden = activeTab !== 'user';
    listEl.textContent = '';
    let entries;
    if (activeTab === 'pending') {
      entries = [];
      PENDING.forEach(function (ts, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, ts]); });
      entries.sort(function (a, b) { return b[1] - a[1]; });
    } else if (activeTab === 'user') {
      entries = [];
      USER_DICT.forEach(function (v, k) { if (!q || k.toLowerCase().indexOf(q) !== -1 || v.toLowerCase().indexOf(q) !== -1) entries.push([k, v]); });
      entries.reverse();
    } else if (activeTab === 'builtin') {
      entries = [];
      for (const k in DICT) {
        if (!q || k.toLowerCase().indexOf(q) !== -1 || DICT[k].toLowerCase().indexOf(q) !== -1) entries.push([k, DICT[k]]);
      }
    } else {
      entries = [];
      IGNORED.forEach(function (ts, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, ts, 0]); });
      XPATH_IGN.forEach(function (ts, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, ts, 1]); });
      entries.sort(function (a, b) { return b[1] - a[1]; });
      if (XPATH_BUILTIN.length) {
        const userNorms = new Set();
        XPATH_IGN.forEach(function (v, k) { userNorms.add(normBuiltinXpath(k)); });
        for (let i = 0; i < XPATH_BUILTIN.length; i++) {
          const bx = XPATH_BUILTIN[i];
          if (q && bx.toLowerCase().indexOf(q) === -1) continue;
          if (!userNorms.has(normBuiltinXpath(bx))) entries.push([bx, 0, 2]);
        }
      }
    }
    if (btnSearchIgnore) {
      const show = activeTab === 'pending' && q && entries.length > 0;
      btnSearchIgnore.hidden = !show;
      if (show) btnSearchIgnore.textContent = '忽略 ' + entries.length + ' 条';
    }
    const cap = activeTab === 'builtin' ? Math.min(entries.length, builtinShown) : Math.min(entries.length, 200);
    for (let i = 0; i < cap; i++) {
      if (activeTab === 'pending') listEl.appendChild(makePendingRow(entries[i][0]));
      else if (activeTab === 'user') listEl.appendChild(makeUserRow(entries[i][0], entries[i][1]));
      else if (activeTab === 'builtin') listEl.appendChild(makeBuiltRow(entries[i][0], entries[i][1]));
      else listEl.appendChild(makeIgnoreRow(entries[i][0], entries[i][2]));
    }
    if (activeTab === 'builtin' && entries.length > cap) {
      const more = h('div', 'ptz-more');
      const btnMore = h('button', 'ptz-btn', '显示更多（还有 ' + (entries.length - cap) + ' 条）');
      btnMore.addEventListener('click', function () {
        builtinShown += 500;
        const st = listEl.scrollTop;
        renderPanel();
        listEl.scrollTop = st;
      });
      more.appendChild(btnMore);
      listEl.appendChild(more);
    }
    if (activeTab !== 'builtin' && entries.length > 200) listEl.appendChild(h('div', 'ptz-more', '仅显示前 200 条，请用搜索过滤'));
    if (!entries.length) {
      listEl.appendChild(h('div', 'ptz-empty', q ? '没有匹配的条目' :
        (activeTab === 'pending' ? (collectOn ? '当前页面暂未发现未翻译文本' : '收集已暂停：点击头部"收集 开"恢复收集未翻译文本') :
         activeTab === 'user' ? '还没有自定义翻译，可在上方直接输入添加' :
         activeTab === 'builtin' ? '内置词库只读，可搜索后点"复制"到自定义词库修改' : '没有已忽略的条目')));
    }
  }

  function openPanelFn() {
    if (!panelEl) ensureUI();
    if (!panelEl) return;
    panelEl.hidden = false;
    renderPanel();
  }

  function closePanelFn() { if (panelEl) panelEl.hidden = true; }

  function syncFabBtn() {
    if (!btnFabEl) return;
    btnFabEl.textContent = fabVisible ? '悬浮 开' : '悬浮 关';
    btnFabEl.classList.toggle('ptz-off', !fabVisible);
    btnFabEl.title = fabVisible
      ? '右下角悬浮按钮当前显示，点击隐藏（记住选择，可用脚本菜单恢复）'
      : '右下角悬浮按钮当前隐藏，点击显示（记住选择）；隐藏时可用脚本菜单"打开未翻译管理"打开本面板';
  }
  function loadFabPref() {
    try { if (localStorage.getItem(STORE_FAB) === '1') fabVisible = true; } catch (e) { }
  }
  function applyFabVisibility() {
    if (fabEl) fabEl.style.display = fabVisible ? '' : 'none';
  }
  function setFabVisible(v) {
    fabVisible = !!v;
    try { localStorage.setItem(STORE_FAB, fabVisible ? '1' : '0'); } catch (e) { }
    applyFabVisibility();
    syncFabBtn();
    refreshMenu();
  }

  function syncCollectBtn() {
    if (!btnCollectEl) return;
    btnCollectEl.textContent = collectOn ? '收集 开' : '收集 关';
    btnCollectEl.classList.toggle('ptz-off', !collectOn);
    btnCollectEl.title = collectOn
      ? '正在收集词库未命中的英文文本，点击暂停收集（翻译不受影响）'
      : '收集已暂停：不再收集未翻译文本（翻译不受影响），点击恢复收集';
  }
  function setCollect(v) {
    collectOn = !!v;
    try { localStorage.setItem(STORE_COLLECT, collectOn ? '1' : '0'); } catch (e) { }
    syncCollectBtn();
    refreshMenu();
    setHint(collectOn ? '已恢复收集未翻译文本' : '已暂停收集未翻译文本（翻译不受影响）');
  }
  function detectMenuApi() {
    if (typeof GM_registerMenuCommand === 'function') return GM_registerMenuCommand;
    if (typeof GM !== 'undefined' && GM && typeof GM.registerMenuCommand === 'function') return GM.registerMenuCommand.bind(GM);
    return null;
  }
  function refreshMenu() {
    if (!menuApi || typeof GM_unregisterMenuCommand !== 'function') return;
    if (menuIdFab != null) { try { GM_unregisterMenuCommand(menuIdFab); } catch (e) { } menuIdFab = null; }
    if (menuIdCollect != null) { try { GM_unregisterMenuCommand(menuIdCollect); } catch (e) { } menuIdCollect = null; }
    try {
      menuIdFab = menuApi(fabVisible ? '隐藏右下角悬浮按钮' : '显示右下角悬浮按钮', function () { setFabVisible(!fabVisible); });
    } catch (e) { menuIdFab = null; }
    try {
      menuIdCollect = menuApi(collectOn ? '收集未翻译项：开' : '收集未翻译项：关', function () { setCollect(!collectOn); });
    } catch (e) { menuIdCollect = null; }
  }
  function registerMenu() {
    menuApi = detectMenuApi();
    if (!menuApi) return;
    try { menuApi('打开未翻译管理', function () { openPanelFn(); }); } catch (e) { }
    refreshMenu();
  }

  function exportData() {
    const payload = {
      app: 'portainer-zh', version: '3.7.1', exportedAt: new Date().toISOString(),
      userDict: (function () { const o = {}; USER_DICT.forEach(function (v, k) { o[k] = v; }); return o; })(),
      pending: (function () { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); return o; })(),
      ignored: (function () { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); return o; })(),
      xpaths: (function () { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); return o; })()
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'portainer-zh-user-dict.json';
      a.className = 'ptz-ui';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
      setHint('已导出 portainer-zh-user-dict.json');
    } catch (e) { setHint('导出失败：' + e.message); }
  }

  function importData(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return 0;
    let n = 0;
    const hasWrapper = Object.prototype.hasOwnProperty.call(data, 'userDict') || Object.prototype.hasOwnProperty.call(data, 'pending');
    const ud = hasWrapper ? (data.userDict && typeof data.userDict === 'object' ? data.userDict : {}) : data;
    Object.keys(ud).forEach(function (k) {
      const v = ud[k];
      if (typeof v === 'string' && addUserTranslation(k, v, true)) n++;
    });
    if (data.pending && typeof data.pending === 'object' && !Array.isArray(data.pending)) {
      Object.keys(data.pending).forEach(function (k) {
        const key = norm(k);
        if (key && !USER_DICT.has(key) && !PENDING.has(key) && shouldCollect(key)) {
          PENDING.set(key, Number(data.pending[k]) || Date.now());
          n++;
        }
      });
      if (PENDING.size > PENDING_MAX) {
        let excess = PENDING.size - PENDING_MAX;
        for (const k of PENDING.keys()) { if (excess <= 0) break; PENDING.delete(k); excess--; }
      }
    }
    if (data.ignored && typeof data.ignored === 'object' && !Array.isArray(data.ignored)) {
      Object.keys(data.ignored).forEach(function (k) {
        const key = norm(k);
        if (key && !IGNORED.has(key)) { IGNORED.set(key, Number(data.ignored[k]) || Date.now()); n++; }
      });
      if (IGNORED.size > IGNORE_MAX) {
        let excess = IGNORED.size - IGNORE_MAX;
        for (const k of IGNORED.keys()) { if (excess <= 0) break; IGNORED.delete(k); excess--; }
      }
      if (n) saveIgnore();
    }
    if (data.xpaths && typeof data.xpaths === 'object') {
      const arr = Array.isArray(data.xpaths) ? data.xpaths : Object.keys(data.xpaths);
      let nx = 0;
      arr.forEach(function (k) {
        const kk = String(k == null ? '' : k).trim();
        if (!kk || kk.length > 500 || !/^[(\//]/.test(kk)) return;
        try { document.createExpression(kk, null); } catch (e) { return; }
        XPATH_IGN.set(kk, Date.now()); nx++;
      });
      if (nx) {
        if (XPATH_IGN.size > XPATH_MAX) {
          let excess = XPATH_IGN.size - XPATH_MAX;
          for (const dk of XPATH_IGN.keys()) { if (excess <= 0) break; XPATH_IGN.delete(dk); excess--; }
        }
        rebuildXpathList();
        purgePendingUnderHits();
        saveXPath();
        n += nx;
      }
    }
    if (n) { CACHE.clear(); rebuildWild(); saveUserDict(); savePendingNow(); translateAll(); }
    return n;
  }

  function ensureUI() {
    if (panelEl || !document.body) return;
    let style = document.getElementById('ptz-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'ptz-style';
      style.textContent = UI_CSS;
      (document.head || document.documentElement).appendChild(style);
    }

    const fab = h('div', 'ptz-ui', '');
    fabEl = fab;
    fab.id = 'ptz-fab';
    fab.title = 'Portainer 汉化 · 未翻译管理';
    fab.appendChild(h('span', 'ptz-fab-ico', '译'));
    badgeEl = h('span', 'ptz-badge', '0');
    badgeEl.hidden = true;
    fab.appendChild(badgeEl);
    fab.addEventListener('click', function () { if (panelEl.hidden) openPanelFn(); else closePanelFn(); });

    panelEl = h('div', 'ptz-ui', '');
    panelEl.id = 'ptz-panel';
    panelEl.hidden = true;

    const head = h('div', 'ptz-head');
    head.appendChild(h('div', 'ptz-title', '未翻译管理'));
    const headBtns = h('div', 'ptz-head-btns');
    const btnExport = h('button', 'ptz-btn', '导出');
    const btnImport = h('button', 'ptz-btn', '导入');
    const btnClose = h('button', 'ptz-btn', '×');
    btnCollectEl = h('button', 'ptz-btn', '');
    btnCollectEl.addEventListener('click', function () { setCollect(!collectOn); });
    syncCollectBtn();
    btnFabEl = h('button', 'ptz-btn', '');
    btnFabEl.addEventListener('click', function () { setFabVisible(!fabVisible); });
    syncFabBtn();
    btnExport.addEventListener('click', exportData);
    btnImport.addEventListener('click', function () { fileInput.click(); });
    btnClose.addEventListener('click', closePanelFn);
    headBtns.appendChild(btnCollectEl);
    headBtns.appendChild(btnFabEl);
    headBtns.appendChild(btnExport);
    headBtns.appendChild(btnImport);
    headBtns.appendChild(btnClose);
    head.appendChild(headBtns);

    const tabs = h('div', 'ptz-tabs');
    const tabPending = h('button', 'active', '');
    tabPending.dataset.tab = 'pending';
    cntPendingEl = h('span', '', '0');
    tabPending.appendChild(document.createTextNode('未翻译 ('));
    tabPending.appendChild(cntPendingEl);
    tabPending.appendChild(document.createTextNode(')'));
    const tabUser = h('button', '', '');
    tabUser.dataset.tab = 'user';
    cntUserEl = h('span', '', '0');
    tabUser.appendChild(document.createTextNode('自定义 ('));
    tabUser.appendChild(cntUserEl);
    tabUser.appendChild(document.createTextNode(')'));
    const tabBuiltin = h('button', '', '');
    tabBuiltin.dataset.tab = 'builtin';
    cntBuiltinEl = h('span', '', '0');
    tabBuiltin.appendChild(document.createTextNode('内置 ('));
    tabBuiltin.appendChild(cntBuiltinEl);
    tabBuiltin.appendChild(document.createTextNode(')'));
    const tabIgnore = h('button', '', '');
    tabIgnore.dataset.tab = 'ignore';
    cntIgnoreEl = h('span', '', '0');
    tabIgnore.appendChild(document.createTextNode('已忽略 ('));
    tabIgnore.appendChild(cntIgnoreEl);
    tabIgnore.appendChild(document.createTextNode(')'));
    tabPending.addEventListener('click', function () { switchTab('pending'); });
    tabUser.addEventListener('click', function () { switchTab('user'); });
    tabBuiltin.addEventListener('click', function () { switchTab('builtin'); });
    tabIgnore.addEventListener('click', function () { switchTab('ignore'); });
    tabs.appendChild(tabPending);
    tabs.appendChild(tabUser);
    tabs.appendChild(tabBuiltin);
    tabs.appendChild(tabIgnore);
    TAB_BTNS.pending = tabPending;
    TAB_BTNS.user = tabUser;
    TAB_BTNS.builtin = tabBuiltin;
    TAB_BTNS.ignore = tabIgnore;

    const searchWrap = h('div', 'ptz-search');
    searchInputEl = h('input', 'ptz-input', '');
    searchInputEl.type = 'text';
    searchInputEl.placeholder = '搜索过滤…';
    searchInputEl.addEventListener('input', renderPanel);
    searchWrap.appendChild(searchInputEl);
    btnSearchIgnore = h('button', 'ptz-btn', '忽略');
    btnSearchIgnore.hidden = true;
    btnSearchIgnore.title = '把全部搜索结果移入已忽略';
    btnSearchIgnore.addEventListener('click', function () {
      const qv = (searchInputEl.value || '').trim().toLowerCase();
      if (!qv) return;
      const hits = [];
      PENDING.forEach(function (ts, k) { if (k.toLowerCase().indexOf(qv) !== -1) hits.push(k); });
      if (hits.length) { ignoreKeys(hits); setHint('已忽略 ' + hits.length + ' 条搜索结果'); renderPanel(); }
    });
    searchWrap.appendChild(btnSearchIgnore);

    const foot = h('div', 'ptz-foot');
    const hint = h('span', 'ptz-hint', '');
    hint.id = 'ptz-hint';
    btnClearPendingEl = h('button', 'ptz-btn', '清空未翻译');
    btnClearPendingEl.title = '直接清空未翻译列表（不加入忽略，相同文本再次出现会重新收集）';
    btnClearPendingEl.addEventListener('click', function () {
      if (!PENDING.size || !window.confirm('清空全部未翻译条目（' + PENDING.size + ' 条）？相同文本再次出现会重新收集。')) return;
      PENDING.clear();
      savePendingNow();
      renderPanel();
    });
    btnIgnoreAllEl = h('button', 'ptz-btn', '忽略全部');
    btnIgnoreAllEl.title = '把全部未翻译条目移入已忽略，之后不再重新收集';
    btnIgnoreAllEl.addEventListener('click', function () {
      if (!PENDING.size || !window.confirm('把全部未翻译条目（' + PENDING.size + ' 条）移入已忽略？')) return;
      ignoreKeys(Array.from(PENDING.keys()));
      renderPanel();
    });
    btnClearIgnoreEl = h('button', 'ptz-btn', '清空已忽略');
    btnClearIgnoreEl.addEventListener('click', function () {
      if (!IGNORED.size || !window.confirm('清空全部已忽略条目（含通配符规则）？仍在页面上的文本会重新收集。')) return;
      IGNORED.clear();
      rebuildWild();
      saveIgnore();
      renderPanel();
    });
    btnClearDictEl = h('button', 'ptz-btn', '清空词库');
    btnClearDictEl.addEventListener('click', function () {
      if (!USER_DICT.size || !window.confirm('清空全部自定义翻译？页面将恢复内置译文。')) return;
      USER_DICT.clear();
      rebuildWild();
      CACHE.clear();
      saveUserDict();
      translateAll();
      renderPanel();
    });
    btnClearXpathEl = h('button', 'ptz-btn', '清空 XPath');
    btnClearXpathEl.title = '清空自己添加的全部 XPath 规则（文本忽略与内置 XPath 规则不受影响），命中区域恢复翻译并重新收集';
    btnClearXpathEl.addEventListener('click', function () {
      if (!XPATH_IGN.size || !window.confirm('清空自己添加的全部 XPath 规则（' + XPATH_IGN.size + ' 条）？内置规则不受影响，命中区域内的文本会重新翻译并重新收集。')) return;
      const n = clearXPathIgnores();
      setHint('已清空 ' + n + ' 条 XPath 规则');
      renderPanel();
    });
    foot.appendChild(hint);
    foot.appendChild(btnClearPendingEl);
    foot.appendChild(btnIgnoreAllEl);
    foot.appendChild(btnClearIgnoreEl);
    foot.appendChild(btnClearXpathEl);
    foot.appendChild(btnClearDictEl);

    fileInput = h('input', 'ptz-ui', '');
    fileInput.id = 'ptz-file';
    fileInput.type = 'file';
    fileInput.accept = '.json,application/json';
    fileInput.setAttribute('hidden', '');
    fileInput.style.display = 'none';
    fileInput.addEventListener('change', function () {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        let data = null;
        try { data = JSON.parse(String(reader.result)); }
        catch (e) { setHint('导入失败：JSON 解析错误'); renderPanel(); return; }
        const n = importData(data);
        setHint(n > 0 ? '导入成功：' + n + ' 条' : '没有可导入的新条目');
        renderPanel();
      };
      reader.readAsText(f);
      fileInput.value = '';
    });

    addRowUserEl = makeAddRowCustom();
    addRowIgnoreEl = makeAddRowIgnore();
    addRowUserEl.hidden = true;
    addRowIgnoreEl.hidden = true;
    panelEl.appendChild(head);
    panelEl.appendChild(tabs);
    panelEl.appendChild(searchWrap);
    panelEl.appendChild(addRowUserEl);
    panelEl.appendChild(addRowIgnoreEl);
    listScrollEl = h('div', 'ptz-list', '');
    panelEl.appendChild(listScrollEl);
    panelEl.appendChild(foot);
    panelEl.appendChild(fileInput);

    document.body.appendChild(fab);
    document.body.appendChild(panelEl);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panelEl && !panelEl.hidden) closePanelFn();
    });
    document.addEventListener('mousedown', function (e) {
      if (!panelEl || panelEl.hidden) return;
      if (!fabVisible) return;
      const t = e.target;
      if (t && (panelEl.contains(t) || (fabEl && fabEl.contains(t)))) return;
      closePanelFn();
    });
    document.addEventListener('wheel', function (e) {
      const list = listScrollEl;
      if (!list || !panelEl || panelEl.hidden) return;
      if (!list.contains(e.target)) return;
      const max = list.scrollHeight - list.clientHeight;
      if (max <= 0) return;
      if ((list.scrollTop <= 0 && e.deltaY < 0) || (list.scrollTop >= max && e.deltaY > 0)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      list.scrollTop += e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    }, { capture: true, passive: false });

    updateBadge();
    renderPanel();
    applyFabVisibility();
  }

  loadStores();
  loadFabPref();
  loadCollectPref();
  boot();
  ensureUI();
  registerMenu();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureUI, { once: true });

  const HOOK_WIN = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
  try {
    HOOK_WIN.__portainerZh = {
      version: '3.7.1',
      dictSize: Object.keys(DICT).length,
      userDictSize: function () { return USER_DICT.size; },
      pendingSize: function () { return PENDING.size; },
      ignoredSize: function () { return IGNORED.size + XPATH_IGN.size; },
      lookup: function (k) { return lookup(k); },
      autoWild: function (k) { return autoWild(k); },
      addIgnorePattern: addIgnorePattern,
      removeIgnorePattern: removeIgnorePattern,
      addXPathIgnore: addXPathIgnore,
      removeXPathIgnore: removeXPathIgnore,
      clearXPathIgnores: clearXPathIgnores,
      countXpathHits: countXpathHits,
      getXPathIgnores: function () { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); return o; },
      xpathForText: xpathForText,
      isFabVisible: function () { return fabVisible; },
      translateAll: translateAll,
      addUserTranslation: addUserTranslation,
      removeUserTranslation: removeUserTranslation,
      getUserDict: function () { const o = {}; USER_DICT.forEach(function (v, k) { o[k] = v; }); return o; },
      getUntranslated: function () { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); return o; },
      getIgnored: function () { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); return o; },
      ignoreUntranslated: function (k) { ignoreKeys([k]); },
      clearUntranslated: function () { PENDING.clear(); savePendingNow(); },
      setFabVisible: setFabVisible,
      locateText: highlightTextOnPage,
      locateXpath: highlightXpathOnPage,
      setCollect: setCollect,
      isCollecting: function () { return collectOn; },
      getXpathBuiltins: function () { return XPATH_BUILTIN.slice(); },
      importData: importData,
      openPanel: openPanelFn,
      closePanel: closePanelFn
    };
  } catch (e) {  }
})();

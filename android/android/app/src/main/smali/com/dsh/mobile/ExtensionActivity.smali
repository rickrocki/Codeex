.class public final Lcom/dsh/mobile/ExtensionActivity;
.super Lcom/facebook/react/ReactActivity;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/ExtensionActivity$Companion;
    }
.end annotation


# static fields
.field public static final COMPONENT_NAME:Ljava/lang/String; = "DshExtension"

.field public static final Companion:Lcom/dsh/mobile/ExtensionActivity$Companion;

.field public static final EVENT_INTENT:Ljava/lang/String; = "dsh.extension.intent"

.field public static final EVENT_TASK_REMOVED:Ljava/lang/String; = "dsh.extension.taskRemoved"

.field public static final EXTRA_PAYLOAD:Ljava/lang/String; = "dsh.extension.payload"

.field public static final INSTANCE_ID_KEY:Ljava/lang/String; = "instanceId"

.field private static final KEY_OPENED_FROM:Ljava/lang/String; = "openedFrom"

.field private static final KEY_WINDOW_LOGO:Ljava/lang/String; = "windowLogo"

.field private static final KEY_WINDOW_NAME:Ljava/lang/String; = "windowName"

.field private static final LAUNCH_KEYS:[Ljava/lang/String;


# instance fields
.field private instanceId:Ljava/lang/String;

.field private openedFromApp:Z

.field private pendingPayload:Ljava/lang/String;

.field private taskRemovedSent:Z


# direct methods
.method static constructor <clinit>()V
    .locals 13

    .line 1
    new-instance v0, Lcom/dsh/mobile/ExtensionActivity$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ExtensionActivity$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/ExtensionActivity;->Companion:Lcom/dsh/mobile/ExtensionActivity$Companion;

    .line 8
    .line 9
    const-string v11, "windowLogo"

    .line 10
    .line 11
    const-string v12, "openedFrom"

    .line 12
    .line 13
    const-string v2, "slug"

    .line 14
    .line 15
    const-string v3, "versionName"

    .line 16
    .line 17
    const-string v4, "title"

    .line 18
    .line 19
    const-string v5, "instanceId"

    .line 20
    .line 21
    const-string v6, "sessionId"

    .line 22
    .line 23
    const-string v7, "cardId"

    .line 24
    .line 25
    const-string v8, "deviceId"

    .line 26
    .line 27
    const-string v9, "detail"

    .line 28
    .line 29
    const-string v10, "windowName"

    .line 30
    .line 31
    filled-new-array/range {v2 .. v12}, [Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    sput-object v0, Lcom/dsh/mobile/ExtensionActivity;->LAUNCH_KEYS:[Ljava/lang/String;

    .line 36
    .line 37
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/ReactActivity;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getLAUNCH_KEYS$cp()[Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/ExtensionActivity;->LAUNCH_KEYS:[Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method private final applyWindowBrand(Lorg/json/JSONObject;)V
    .locals 3

    .line 1
    if-eqz p1, :cond_4

    .line 2
    .line 3
    const-string v0, "windowName"

    .line 4
    .line 5
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    const-string v1, "windowLogo"

    .line 21
    .line 22
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_0

    .line 42
    .line 43
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-eqz v1, :cond_4

    .line 48
    .line 49
    :cond_0
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    const/4 v2, 0x0

    .line 54
    if-eqz v1, :cond_2

    .line 55
    .line 56
    :try_start_0
    const-string v1, "file://"

    .line 57
    .line 58
    invoke-static {p1, v1}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-static {p1}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 63
    .line 64
    .line 65
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 66
    goto :goto_0

    .line 67
    :catchall_0
    move-exception p1

    .line 68
    new-instance v1, Lye2;

    .line 69
    .line 70
    invoke-direct {v1, p1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 71
    .line 72
    .line 73
    move-object p1, v1

    .line 74
    :goto_0
    nop

    .line 75
    instance-of v1, p1, Lye2;

    .line 76
    .line 77
    if-nez v1, :cond_1

    .line 78
    .line 79
    move-object v2, p1

    .line 80
    :cond_1
    check-cast v2, Landroid/graphics/Bitmap;

    .line 81
    .line 82
    :cond_2
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 83
    .line 84
    .line 85
    move-result p1

    .line 86
    if-nez p1, :cond_3

    .line 87
    .line 88
    sget p1, Lcom/dsh/mobile/R$string;->app_name:I

    .line 89
    .line 90
    invoke-virtual {p0, p1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    :cond_3
    new-instance p1, Landroid/app/ActivityManager$TaskDescription;

    .line 98
    .line 99
    invoke-direct {p1, v0, v2}, Landroid/app/ActivityManager$TaskDescription;-><init>(Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 100
    .line 101
    .line 102
    :try_start_1
    invoke-virtual {p0, p1}, Landroid/app/Activity;->setTaskDescription(Landroid/app/ActivityManager$TaskDescription;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 103
    .line 104
    .line 105
    :catch_0
    :cond_4
    return-void
.end method

.method private final currentContext()Lcom/facebook/react/bridge/ReactContext;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-virtual {p0}, Landroid/app/Activity;->getApplication()Landroid/app/Application;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    instance-of v2, v1, Lcom/facebook/react/ReactApplication;

    .line 7
    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    check-cast v1, Lcom/facebook/react/ReactApplication;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v1, v0

    .line 14
    :goto_0
    if-eqz v1, :cond_1

    .line 15
    .line 16
    invoke-interface {v1}, Lcom/facebook/react/ReactApplication;->getReactHost()Lcom/facebook/react/ReactHost;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    if-eqz v1, :cond_1

    .line 21
    .line 22
    invoke-interface {v1}, Lcom/facebook/react/ReactHost;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 23
    .line 24
    .line 25
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    goto :goto_1

    .line 27
    :cond_1
    move-object v1, v0

    .line 28
    goto :goto_1

    .line 29
    :catchall_0
    move-exception v1

    .line 30
    new-instance v2, Lye2;

    .line 31
    .line 32
    invoke-direct {v2, v1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 33
    .line 34
    .line 35
    move-object v1, v2

    .line 36
    :goto_1
    nop

    .line 37
    instance-of v2, v1, Lye2;

    .line 38
    .line 39
    if-eqz v2, :cond_2

    .line 40
    .line 41
    move-object v1, v0

    .line 42
    :cond_2
    check-cast v1, Lcom/facebook/react/bridge/ReactContext;

    .line 43
    .line 44
    if-eqz v1, :cond_3

    .line 45
    .line 46
    return-object v1

    .line 47
    :cond_3
    :try_start_1
    invoke-virtual {p0}, Lcom/facebook/react/ReactActivity;->getReactDelegate()Lcom/facebook/react/ReactDelegate;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    if-eqz p0, :cond_4

    .line 52
    .line 53
    invoke-virtual {p0}, Lcom/facebook/react/ReactDelegate;->getCurrentReactContext()Lcom/facebook/react/bridge/ReactContext;

    .line 54
    .line 55
    .line 56
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 57
    goto :goto_2

    .line 58
    :cond_4
    move-object p0, v0

    .line 59
    goto :goto_2

    .line 60
    :catchall_1
    move-exception p0

    .line 61
    new-instance v1, Lye2;

    .line 62
    .line 63
    invoke-direct {v1, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 64
    .line 65
    .line 66
    move-object p0, v1

    .line 67
    :goto_2
    nop

    .line 68
    instance-of v1, p0, Lye2;

    .line 69
    .line 70
    if-nez v1, :cond_5

    .line 71
    .line 72
    move-object v0, p0

    .line 73
    :cond_5
    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 74
    .line 75
    return-object v0
.end method

.method private final deliver(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/ExtensionActivity;->currentContext()Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    iput-object v1, p0, Lcom/dsh/mobile/ExtensionActivity;->pendingPayload:Ljava/lang/String;

    .line 15
    .line 16
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    const-string v2, "payload"

    .line 21
    .line 22
    invoke-interface {v1, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object p1, p0, Lcom/dsh/mobile/ExtensionActivity;->instanceId:Ljava/lang/String;

    .line 26
    .line 27
    if-eqz p1, :cond_0

    .line 28
    .line 29
    const-string v2, "instanceId"

    .line 30
    .line 31
    invoke-interface {v1, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    const-string p1, "dsh.extension.intent"

    .line 35
    .line 36
    invoke-direct {p0, v0, p1, v1}, Lcom/dsh/mobile/ExtensionActivity;->emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :cond_1
    iput-object p1, p0, Lcom/dsh/mobile/ExtensionActivity;->pendingPayload:Ljava/lang/String;

    .line 41
    .line 42
    return-void
.end method

.method private final emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    :try_start_0
    const-class p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 2
    .line 3
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 8
    .line 9
    invoke-interface {p0, p2, p3}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    :catchall_0
    return-void
.end method

.method private final signalTaskRemoved()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/ExtensionActivity;->taskRemovedSent:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/ExtensionActivity;->currentContext()Lcom/facebook/react/bridge/ReactContext;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-nez v1, :cond_1

    .line 16
    .line 17
    :cond_0
    return-void

    .line 18
    :cond_1
    const/4 v1, 0x1

    .line 19
    iput-boolean v1, p0, Lcom/dsh/mobile/ExtensionActivity;->taskRemovedSent:Z

    .line 20
    .line 21
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    iget-object v2, p0, Lcom/dsh/mobile/ExtensionActivity;->instanceId:Ljava/lang/String;

    .line 26
    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    const-string v3, "instanceId"

    .line 30
    .line 31
    invoke-interface {v1, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    :cond_2
    const-string v2, "dsh.extension.taskRemoved"

    .line 35
    .line 36
    invoke-direct {p0, v0, v2, v1}, Lcom/dsh/mobile/ExtensionActivity;->emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method


# virtual methods
.method public createReactActivityDelegate()Lcom/facebook/react/ReactActivityDelegate;
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/ExtensionActivity$createReactActivityDelegate$1;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/dsh/mobile/ExtensionActivity$createReactActivityDelegate$1;-><init>(Lcom/dsh/mobile/ExtensionActivity;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public getMainComponentName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DshExtension"

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOpenedFromApp$com_dsh_mobile_app_directRelease()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/ExtensionActivity;->openedFromApp:Z

    .line 2
    .line 3
    return p0
.end method

.method public onCreate(Landroid/os/Bundle;)V
    .locals 2

    .line 1
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    sget-object p1, Lcom/dsh/mobile/ExtensionActivity;->Companion:Lcom/dsh/mobile/ExtensionActivity$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {p1, v0}, Lcom/dsh/mobile/ExtensionActivity$Companion;->payloadOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Lorg/json/JSONObject;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {p1, v1}, Lcom/dsh/mobile/ExtensionActivity$Companion;->instanceIdOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/ExtensionActivity;->instanceId:Ljava/lang/String;

    .line 23
    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    const-string p1, "openedFrom"

    .line 27
    .line 28
    invoke-virtual {v0, p1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    goto :goto_0

    .line 33
    :cond_0
    const/4 p1, 0x0

    .line 34
    :goto_0
    const-string v1, "app"

    .line 35
    .line 36
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    iput-boolean p1, p0, Lcom/dsh/mobile/ExtensionActivity;->openedFromApp:Z

    .line 41
    .line 42
    invoke-direct {p0, v0}, Lcom/dsh/mobile/ExtensionActivity;->applyWindowBrand(Lorg/json/JSONObject;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public onDestroy()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->isFinishing()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/ExtensionActivity;->signalTaskRemoved()V

    .line 8
    .line 9
    .line 10
    :cond_0
    invoke-super {p0}, Lcom/facebook/react/ReactActivity;->onDestroy()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public onNewIntent(Landroid/content/Intent;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onNewIntent(Landroid/content/Intent;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1}, Landroid/app/Activity;->setIntent(Landroid/content/Intent;)V

    .line 8
    .line 9
    .line 10
    sget-object v0, Lcom/dsh/mobile/ExtensionActivity;->Companion:Lcom/dsh/mobile/ExtensionActivity$Companion;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/ExtensionActivity$Companion;->instanceIdOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iput-object v1, p0, Lcom/dsh/mobile/ExtensionActivity;->instanceId:Ljava/lang/String;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/ExtensionActivity$Companion;->payloadOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Lorg/json/JSONObject;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    invoke-virtual {p1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-direct {p0, p1}, Lcom/dsh/mobile/ExtensionActivity;->deliver(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public onResume()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/facebook/react/ReactActivity;->onResume()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/ExtensionActivity;->pendingPayload:Ljava/lang/String;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0, v0}, Lcom/dsh/mobile/ExtensionActivity;->deliver(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public final returnToAppAndFinish$com_dsh_mobile_app_directRelease()V
    .locals 2

    .line 1
    new-instance v0, Landroid/content/Intent;

    .line 2
    .line 3
    const-class v1, Lcom/dsh/mobile/MainActivity;

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 6
    .line 7
    .line 8
    const/high16 v1, 0x20020000

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 11
    .line 12
    .line 13
    :try_start_0
    invoke-virtual {p0, v0}, Landroid/content/Context;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    .line 16
    :catchall_0
    invoke-virtual {p0}, Landroid/app/Activity;->finishAndRemoveTask()V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final setOpenedFromApp$com_dsh_mobile_app_directRelease(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ExtensionActivity;->openedFromApp:Z

    .line 2
    .line 3
    return-void
.end method

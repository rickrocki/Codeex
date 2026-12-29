.class public final Lcom/dsh/mobile/BrowserActivity;
.super Lcom/facebook/react/ReactActivity;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/BrowserActivity$Companion;
    }
.end annotation


# static fields
.field public static final COMPONENT_NAME:Ljava/lang/String; = "DshBrowser"

.field public static final Companion:Lcom/dsh/mobile/BrowserActivity$Companion;

.field public static final EVENT_TASK_REMOVED:Ljava/lang/String; = "dsh.browser.taskRemoved"

.field public static final EVENT_URL:Ljava/lang/String; = "dsh.browser.intent"

.field public static final EVENT_WINDOW_FOCUS:Ljava/lang/String; = "dsh.browser.windowFocus"

.field public static final EXTRA_URL:Ljava/lang/String; = "dsh.browser.url"

.field public static final LAUNCH_URL_KEY:Ljava/lang/String; = "url"

.field private static final TASK_CARD_COLOR:I

.field private static volatile windowResumed:Z


# instance fields
.field private pendingUrl:Ljava/lang/String;

.field private taskRemovedSent:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/BrowserActivity$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/BrowserActivity$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/BrowserActivity;->Companion:Lcom/dsh/mobile/BrowserActivity$Companion;

    .line 8
    .line 9
    const v0, -0xe7d1b6

    .line 10
    .line 11
    .line 12
    sput v0, Lcom/dsh/mobile/BrowserActivity;->TASK_CARD_COLOR:I

    .line 13
    .line 14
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

.method public static final synthetic access$getWindowResumed$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/BrowserActivity;->windowResumed:Z

    .line 2
    .line 3
    return v0
.end method

.method private final applySystemBarAppearance()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    new-instance v2, Lnu0;

    .line 14
    .line 15
    invoke-direct {v2, v1}, Lnu0;-><init>(Landroid/view/View;)V

    .line 16
    .line 17
    .line 18
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 19
    .line 20
    const/16 v3, 0x23

    .line 21
    .line 22
    if-lt v1, v3, :cond_0

    .line 23
    .line 24
    new-instance v1, Llb3;

    .line 25
    .line 26
    invoke-direct {v1, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/16 v3, 0x1e

    .line 31
    .line 32
    if-lt v1, v3, :cond_1

    .line 33
    .line 34
    new-instance v1, Lkb3;

    .line 35
    .line 36
    invoke-direct {v1, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_1
    const/16 v3, 0x1a

    .line 41
    .line 42
    if-lt v1, v3, :cond_2

    .line 43
    .line 44
    new-instance v1, Ljb3;

    .line 45
    .line 46
    invoke-direct {v1, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_2
    new-instance v1, Lib3;

    .line 51
    .line 52
    invoke-direct {v1, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 53
    .line 54
    .line 55
    :goto_0
    sget-object v0, Lcom/dsh/mobile/StartupSurface;->INSTANCE:Lcom/dsh/mobile/StartupSurface;

    .line 56
    .line 57
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/StartupSurface;->isNight(Landroid/content/Context;)Z

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    xor-int/lit8 p0, p0, 0x1

    .line 62
    .line 63
    invoke-virtual {v1, p0}, Lyz3;->d(Z)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v1, p0}, Lyz3;->c(Z)V

    .line 67
    .line 68
    .line 69
    return-void
.end method

.method private final applyTaskCard()V
    .locals 4

    .line 1
    sget v0, Lcom/dsh/mobile/R$string;->browser_task_label:I

    .line 2
    .line 3
    sget v1, Lcom/dsh/mobile/R$string;->app_name:I

    .line 4
    .line 5
    invoke-virtual {p0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    new-instance v1, Landroid/app/ActivityManager$TaskDescription;

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    sget v3, Lcom/dsh/mobile/BrowserActivity;->TASK_CARD_COLOR:I

    .line 24
    .line 25
    invoke-direct {v1, v0, v2, v3}, Landroid/app/ActivityManager$TaskDescription;-><init>(Ljava/lang/String;Landroid/graphics/Bitmap;I)V

    .line 26
    .line 27
    .line 28
    :try_start_0
    invoke-virtual {p0, v1}, Landroid/app/Activity;->setTaskDescription(Landroid/app/ActivityManager$TaskDescription;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    :catch_0
    return-void
.end method

.method private final applyWindowChrome()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-static {v0, v1}, Lsz3;->b(Landroid/view/Window;Z)V

    .line 7
    .line 8
    .line 9
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 10
    .line 11
    const/16 v2, 0x1d

    .line 12
    .line 13
    if-lt v1, v2, :cond_0

    .line 14
    .line 15
    invoke-static {v0}, Lmj;->q(Landroid/view/Window;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    invoke-static {v0}, Lcom/dsh/mobile/BrowserActivityKt;->access$transparentBrowserSystemBars(Landroid/view/Window;)V

    .line 19
    .line 20
    .line 21
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->applySystemBarAppearance()V

    .line 22
    .line 23
    .line 24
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
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->currentContext()Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    iput-object v1, p0, Lcom/dsh/mobile/BrowserActivity;->pendingUrl:Ljava/lang/String;

    .line 15
    .line 16
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    const-string v2, "url"

    .line 21
    .line 22
    invoke-interface {v1, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const-string p1, "dsh.browser.intent"

    .line 26
    .line 27
    invoke-direct {p0, v0, p1, v1}, Lcom/dsh/mobile/BrowserActivity;->emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    iput-object p1, p0, Lcom/dsh/mobile/BrowserActivity;->pendingUrl:Ljava/lang/String;

    .line 32
    .line 33
    return-void
.end method

.method private final emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Ljava/lang/Object;)V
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
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/BrowserActivity;->taskRemovedSent:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->currentContext()Lcom/facebook/react/bridge/ReactContext;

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
    iput-boolean v1, p0, Lcom/dsh/mobile/BrowserActivity;->taskRemovedSent:Z

    .line 20
    .line 21
    const-string v1, "dsh.browser.taskRemoved"

    .line 22
    .line 23
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-direct {p0, v0, v1, v2}, Lcom/dsh/mobile/BrowserActivity;->emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private final signalWindowFocus(Z)V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->currentContext()Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-nez v1, :cond_1

    .line 12
    .line 13
    :cond_0
    return-void

    .line 14
    :cond_1
    const-string v1, "dsh.browser.windowFocus"

    .line 15
    .line 16
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-direct {p0, v0, v1, p1}, Lcom/dsh/mobile/BrowserActivity;->emit(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public createReactActivityDelegate()Lcom/facebook/react/ReactActivityDelegate;
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/BrowserActivity$createReactActivityDelegate$1;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/dsh/mobile/BrowserActivity$createReactActivityDelegate$1;-><init>(Lcom/dsh/mobile/BrowserActivity;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public getMainComponentName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DshBrowser"

    .line 2
    .line 3
    return-object p0
.end method

.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->applySystemBarAppearance()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onCreate(Landroid/os/Bundle;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->applyWindowChrome()V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->applyTaskCard()V

    .line 8
    .line 9
    .line 10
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
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->signalTaskRemoved()V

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
    .locals 1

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
    sget-object v0, Lcom/dsh/mobile/BrowserActivity;->Companion:Lcom/dsh/mobile/BrowserActivity$Companion;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/BrowserActivity$Companion;->urlOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    if-nez p1, :cond_0

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/BrowserActivity;->deliver(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public onPause()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/facebook/react/ReactActivity;->onPause()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    sput-boolean v0, Lcom/dsh/mobile/BrowserActivity;->windowResumed:Z

    .line 6
    .line 7
    invoke-direct {p0, v0}, Lcom/dsh/mobile/BrowserActivity;->signalWindowFocus(Z)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onResume()V
    .locals 2

    .line 1
    invoke-super {p0}, Lcom/facebook/react/ReactActivity;->onResume()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    sput-boolean v0, Lcom/dsh/mobile/BrowserActivity;->windowResumed:Z

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/BrowserActivity;->applySystemBarAppearance()V

    .line 8
    .line 9
    .line 10
    iget-object v1, p0, Lcom/dsh/mobile/BrowserActivity;->pendingUrl:Ljava/lang/String;

    .line 11
    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    invoke-direct {p0, v1}, Lcom/dsh/mobile/BrowserActivity;->deliver(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-direct {p0, v0}, Lcom/dsh/mobile/BrowserActivity;->signalWindowFocus(Z)V

    .line 18
    .line 19
    .line 20
    return-void
.end method
